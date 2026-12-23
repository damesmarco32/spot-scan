import AVFoundation
import Capacitor
import PhotosUI
import UIKit
import UniformTypeIdentifiers

@objc(PoseCoachPlugin)
public class PoseCoachPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "PoseCoachPlugin"
    public let jsName = "PoseCoach"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "analyze", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "closeUp", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "done", returnType: CAPPluginReturnPromise)
    ]
    private var pending: CAPPluginCall?
    /// Our own copy of the clip being read, kept until the app is done with it.
    private var clip: URL?

    @objc func analyze(_ call: CAPPluginCall) {
        let camera = call.getString("source") == "camera"
        DispatchQueue.main.async {
            guard self.pending == nil else { return call.reject("Already open", "busy") }
            self.pending = call
            if camera { self.openCamera() } else { self.openLibrary() }
        }
    }

    @objc func closeUp(_ call: CAPPluginCall) {
        let from = call.getDouble("from") ?? 0
        let to = call.getDouble("to") ?? 0
        let near = (call.getArray("near") as? [NSNumber]).flatMap { $0.count == 2 ? CGPoint(x: $0[0].doubleValue, y: $0[1].doubleValue) : nil }
        DispatchQueue.main.async {
            guard let clip = self.clip else { return call.reject("unreadable", "unreadable") }
            Task.detached(priority: .userInitiated) {
                do {
                    call.resolve(try await PoseReader.closeUp(clip, from: from, to: to, near: near))
                } catch {
                    let code = Self.code(error)
                    call.reject(code, code)
                }
            }
        }
    }

    @objc func done(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.forget()
            call.resolve()
        }
    }

    private func forget() {
        if let clip { try? FileManager.default.removeItem(at: clip) }
        clip = nil
    }

    private static func code(_ error: Error) -> String {
        (error as? PoseReader.Problem) == .tracking ? "tracking" : "unreadable"
    }

    private func openLibrary() {
        var setup = PHPickerConfiguration()
        setup.filter = .videos
        setup.selectionLimit = 1
        let picker = PHPickerViewController(configuration: setup)
        picker.delegate = self
        show(picker)
    }

    private func openCamera() {
        guard UIImagePickerController.isSourceTypeAvailable(.camera) else { return fail("no_camera") }
        AVCaptureDevice.requestAccess(for: .video) { allowed in
            DispatchQueue.main.async {
                guard allowed else { return self.fail("camera_denied") }
                let picker = UIImagePickerController()
                picker.sourceType = .camera
                picker.mediaTypes = [UTType.movie.identifier]
                picker.cameraCaptureMode = .video
                picker.videoQuality = .typeHigh
                picker.videoMaximumDuration = 15
                picker.delegate = self
                self.show(picker)
            }
        }
    }

    private func show(_ controller: UIViewController) {
        controller.modalPresentationStyle = .fullScreen
        guard let host = bridge?.viewController else { return fail("unreadable") }
        host.present(controller, animated: true)
    }

    private func fail(_ code: String) {
        pending?.reject(code, code)
        pending = nil
    }

    private func cancel() {
        pending?.resolve(["cancelled": true])
        pending = nil
    }

    private func read(_ url: URL) {
        notifyListeners("reading", data: [:])
        forget()
        clip = url
        Task.detached(priority: .userInitiated) {
            do {
                let result = try await PoseReader.overview(url)
                await MainActor.run {
                    self.pending?.resolve(result)
                    self.pending = nil
                }
            } catch {
                let code = Self.code(error)
                await MainActor.run { self.fail(code) }
            }
        }
    }
}

extension PoseCoachPlugin: PHPickerViewControllerDelegate {
    public func picker(_ picker: PHPickerViewController, didFinishPicking results: [PHPickerResult]) {
        picker.dismiss(animated: true)
        guard let item = results.first?.itemProvider else { return cancel() }
        notifyListeners("reading", data: [:])
        item.loadFileRepresentation(forTypeIdentifier: UTType.movie.identifier) { url, _ in
            // the file is gone once this returns, so take a copy
            let copy = url.flatMap { source -> URL? in
                let target = FileManager.default.temporaryDirectory
                    .appendingPathComponent(UUID().uuidString)
                    .appendingPathExtension(source.pathExtension)
                return (try? FileManager.default.copyItem(at: source, to: target)) == nil ? nil : target
            }
            DispatchQueue.main.async {
                if let copy { self.read(copy) } else { self.fail("unreadable") }
            }
        }
    }
}

extension PoseCoachPlugin: UIImagePickerControllerDelegate, UINavigationControllerDelegate {
    public func imagePickerControllerDidCancel(_ picker: UIImagePickerController) {
        picker.dismiss(animated: true)
        cancel()
    }

    public func imagePickerController(_ picker: UIImagePickerController, didFinishPickingMediaWithInfo info: [UIImagePickerController.InfoKey: Any]) {
        picker.dismiss(animated: true)
        guard let clip = info[.mediaURL] as? URL else { return fail("unreadable") }
        // keep the filmed clip in Photos if the person allows it; read it either way
        PHPhotoLibrary.requestAuthorization(for: .addOnly) { status in
            guard status == .authorized else {
                return DispatchQueue.main.async { self.read(clip) }
            }
            PHPhotoLibrary.shared().performChanges({
                PHAssetChangeRequest.creationRequestForAssetFromVideo(atFileURL: clip)
            }, completionHandler: { _, _ in
                DispatchQueue.main.async { self.read(clip) }
            })
        }
    }
}
