import AVFoundation
import UIKit
import Vision

/// Reads body points from a clip. Everything runs on the phone.
struct PoseReader {
    enum Problem: Error { case unreadable, tracking }

    static let maxSeconds = 15.0
    static let joints: [(String, VNHumanBodyPoseObservation.JointName)] = [
        ("nose", .nose), ("neck", .neck), ("root", .root),
        ("leftShoulder", .leftShoulder), ("rightShoulder", .rightShoulder),
        ("leftElbow", .leftElbow), ("rightElbow", .rightElbow),
        ("leftWrist", .leftWrist), ("rightWrist", .rightWrist),
        ("leftHip", .leftHip), ("rightHip", .rightHip),
        ("leftKnee", .leftKnee), ("rightKnee", .rightKnee),
        ("leftAnkle", .leftAnkle), ("rightAnkle", .rightAnkle)
    ]

    /// A quick look over the whole clip: body points only, 12 a second, so the app can find the jump.
    static func overview(_ url: URL) async throws -> [String: Any] {
        let asset = AVURLAsset(url: url)
        guard let length = try? await asset.load(.duration).seconds, length.isFinite, length > 0.2 else {
            throw Problem.unreadable
        }
        let cut = length > maxSeconds
        let start = cut ? (length - maxSeconds) / 2 : 0
        let span = min(length, maxSeconds)
        var result = try await read(asset, from: start, span: span, count: min(120, max(24, Int(span * 12))), near: nil, pictures: false)
        result["dur"] = start + span
        result["cut"] = cut
        return result
    }

    /// A close look at the moments around the jump, with a small picture of each one.
    static func closeUp(_ url: URL, from: Double, to: Double, near: CGPoint?) async throws -> [String: Any] {
        let asset = AVURLAsset(url: url)
        guard to > from else { throw Problem.unreadable }
        var result = try await read(asset, from: from, span: to - from, count: 64, near: near, pictures: true)
        result["dur"] = to
        return result
    }

    private static func read(_ asset: AVURLAsset, from start: Double, span: Double, count: Int, near: CGPoint?, pictures: Bool) async throws -> [String: Any] {
        let maker = AVAssetImageGenerator(asset: asset)
        maker.appliesPreferredTrackTransform = true
        maker.maximumSize = CGSize(width: 960, height: 960)
        maker.requestedTimeToleranceBefore = .zero
        maker.requestedTimeToleranceAfter = .zero

        var frames: [[String: Any]] = []
        var size = CGSize.zero
        var last = near
        var unseen = 0
        var trackingFailures = 0
        for index in 0..<count {
            let time = start + span * (Double(index) + 0.5) / Double(count)
            guard let image = try? await maker.image(at: CMTime(seconds: time, preferredTimescale: 600)).image else { continue }
            autoreleasepool {
                size = CGSize(width: image.width, height: image.height)
                var points: [String: [Double]] = [:]
                let request = VNDetectHumanBodyPoseRequest()
                do {
                    try VNImageRequestHandler(cgImage: image, orientation: .up).perform([request])
                    if let person = pick(request.results ?? [], near: last) {
                        points = person.points
                        last = person.center
                        unseen = 0
                    } else {
                        // out of sight for a while: whoever is biggest next is the skater again
                        unseen += 1
                        if unseen > 8 { last = nil }
                    }
                } catch {
                    trackingFailures += 1
                }
                var frame: [String: Any] = ["t": time, "p": points]
                if pictures {
                    guard let picture = small(image) else { return }
                    frame["img"] = picture
                }
                frames.append(frame)
            }
        }
        guard !frames.isEmpty else { throw Problem.unreadable }
        guard trackingFailures < frames.count else { throw Problem.tracking }
        return ["w": size.width, "h": size.height, "frames": frames]
    }

    private struct Person { let points: [String: [Double]]; let center: CGPoint; let height: Double }

    /// The skater is the biggest body at first, then whoever is closest to where the skater just was.
    private static func pick(_ bodies: [VNHumanBodyPoseObservation], near last: CGPoint?) -> Person? {
        let people = bodies.compactMap { body -> Person? in
            guard let all = try? body.recognizedPoints(.all) else { return nil }
            var points: [String: [Double]] = [:]
            for (name, joint) in joints {
                guard let point = all[joint], point.confidence > 0 else { continue }
                // Vision counts y from the bottom, the app counts from the top
                points[name] = [Double(point.location.x), Double(1 - point.location.y), Double(point.confidence)]
            }
            let sure = points.values.filter { $0[2] >= 0.3 }
            guard sure.count >= 5 else { return nil }
            let xs = sure.map { $0[0] }, ys = sure.map { $0[1] }
            let center = CGPoint(x: xs.reduce(0, +) / Double(xs.count), y: ys.reduce(0, +) / Double(ys.count))
            return Person(points: points, center: center, height: ys.max()! - ys.min()!)
        }
        guard let last else { return people.max { $0.height < $1.height } }
        func away(_ person: Person) -> Double { hypot(person.center.x - last.x, person.center.y - last.y) }
        // someone far from where the skater just was is somebody else
        return people.filter { away($0) < 0.3 }.min { away($0) < away($1) }
    }

    private static func small(_ image: CGImage) -> String? {
        let scale = min(1, 480 / CGFloat(max(image.width, image.height)))
        let size = CGSize(width: CGFloat(image.width) * scale, height: CGFloat(image.height) * scale)
        let format = UIGraphicsImageRendererFormat()
        format.scale = 1
        let data = UIGraphicsImageRenderer(size: size, format: format).jpegData(withCompressionQuality: 0.6) { _ in
            UIImage(cgImage: image).draw(in: CGRect(origin: .zero, size: size))
        }
        return "data:image/jpeg;base64," + data.base64EncodedString()
    }
}
