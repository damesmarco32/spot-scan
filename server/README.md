# Spot scan server

A small Cloudflare Worker that keeps the Claude key away from the public app.

- `ANTHROPIC_API_KEY` and `APP_CODE` are secrets, typed into Cloudflare. They are never in this repository or the app's files.
- `DAILY_SCANS` and `DAILY_CLIPS` cap the scans and clips in any 24 hours.
- It answers only requests that carry the app code, and it stores nothing except the times of recent scans.
