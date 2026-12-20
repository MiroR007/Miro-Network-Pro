# Miro Network Pro

**Open-source network management for home and office.**

[![Preview](https://img.shields.io/badge/preview-1.9.0-d4ad38)](https://github.com/MiroR007/Miro-Network-Pro/tree/dev/1.9)
[![License](https://img.shields.io/badge/license-GPL--3.0-green)](LICENSE)
[![Windows](https://img.shields.io/badge/platform-Windows-blue)](https://github.com/MiroR007/Miro-Network-Pro/releases)

A local-first dashboard for supported FRITZ!Box routers using TR-064. Manage devices, monitor available traffic measurements and organize network policies from one interface.

> **Version 1.9.0:** public update approved after preview testing. Some router-dependent functions still need validation. [Stable releases](https://github.com/MiroR007/Miro-Network-Pro/releases) remain separate.

## What's new in 1.9

- Responsive navy-and-gold dashboard with configurable panels, larger controls and device icons.
- Arabic, English, German and Kurdish (Kurmanji), with RTL/LTR switching and an expanded 797-entry translation catalog.
- Website policy drafts, category libraries, device groups, exceptions, schedules and list imports.
- Improved event log, time filters, retention options and CSV export.
- Guest network discovery, router diagnostics and locally stored network profiles.
- Integrated M-Lab speed test with download/upload, latency, variation and estimated suitability for gaming, video and live streaming. Explicit consent is required; incomplete measurements remain marked as incomplete.
- In-app dialogs instead of browser prompts; update checks in Settings.

## Screenshots

All preview images use synthetic demonstration data, never household device names or router credentials.

<!-- PREVIEW_GALLERY_START -->
### Dashboard

![Dashboard](docs/preview-dashboard.png)

### Device management

![Device management](docs/preview-devices.png)

### Website policies

![Website policies](docs/preview-filtering.png)

### Event log

![Event log](docs/preview-logs.png)

### Guest network

![Guest network](docs/preview-guest.png)

### Internet speed test

![Internet speed test](docs/preview-speed.png)
<!-- PREVIEW_GALLERY_END -->

## Run the preview

1. Download or clone the `dev/1.9` branch.
2. Install Python 3, then run `python -X utf8 network.py --dev-isolated` in the project folder.
3. Connect only to a router you are authorized to administer. Enable TR-064 on the router as needed.
4. To explore without a router, open `Miro-Preview.html` in a browser and use the demonstration data.

The Windows installer is built by [GitHub Actions](https://github.com/MiroR007/Miro-Network-Pro/actions/workflows/windows-preview.yml). The installer is unsigned. Do not disable Windows security protections to install it.

## Compatibility and limitations

- Device reading and some traffic measurements were previously tested with FRITZ!Box 7590 AX / FRITZ!OS 8.51. Capabilities depend on firmware and permissions.
- Website rules saved locally are drafts; actual blocking depends on router access profiles and configuration. Not every router action is supported or verified.
- Per-device traffic is only displayed when the router provides measurements. Speed-test ratings are estimates, not application-specific guarantees.
- Local schedules require the host to remain connected and running; the router's native schedule is preferable for independent operation.
- External router web links are separate from TR-064 control. Use a securely configured VPN for remote management; do not expose management ports directly.
- The four-language catalog has automated regression coverage; full visual verification and native-speaker review are still needed.
- Android standalone builds and automatic installation of updates are not available in this preview.

## Privacy and security

Router credentials stay in session memory. Local settings and logs reside in the browser. The server binds to loopback. The optional M-Lab test sends measurement data and the public IP to M-Lab only after explicit consent. Never publish real logs, credentials or private device details in issues.

## Development

Run `node test_locale_review.js`, `node test_pro_review.js`, `node test_speed.js`, `node test_dialog_layout.js`, `python test_wifi18.py` and `python test_update19.py` to exercise key regression checks. See [development notes](DEVELOPMENT-1.9.md).

Feedback and contributions are welcome through Issues and Pull Requests.

## License

GNU General Public License v3.0 — see [LICENSE](LICENSE).

Independent open-source project; not affiliated with FRITZ!/AVM or M-Lab.
