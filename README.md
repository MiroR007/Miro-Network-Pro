# Miro Network Pro

**Open-source network management for home and office.**

[![Release](https://img.shields.io/badge/release-1.9.1-234b75)](https://github.com/MiroR007/Miro-Network-Pro/releases/tag/v1.9.1)
[![Source](https://img.shields.io/badge/source-1.9-d4ad38)](https://github.com/MiroR007/Miro-Network-Pro/tree/dev/1.9)
[![License](https://img.shields.io/badge/license-GPL--3.0-green)](LICENSE)
[![Platform](https://img.shields.io/badge/platform-Windows-blue)](#getting-started)

Miro Network Pro brings device management, network monitoring and router controls into one local-first interface for supported FRITZ!Box routers using TR-064.

## Latest release — 1.9.1

Version 1.9.1 saves website lists, group assignments and hidden offline devices locally per network. The group editor brings devices, domains and schedules together. Apply filters and access profiles on the FRITZ!Box to enforce blocking.

**[Explore 1.9, its changelog and current screenshot gallery →](https://github.com/MiroR007/Miro-Network-Pro/tree/dev/1.9)**

[Windows preview build status](https://github.com/MiroR007/Miro-Network-Pro/actions/workflows/windows-preview.yml) · [Screenshot generation status](https://github.com/MiroR007/Miro-Network-Pro/actions/workflows/preview-screenshots.yml)

Version 1.9.1 is available through the program's Settings → Updates screen. Exit the app from the Windows notification area before installing. **[Download the Windows installer](https://github.com/MiroR007/Miro-Network-Pro/releases/download/v1.9.1/Miro-Network-Pro-Setup-1.9.1.exe)** or [view release notes and SHA-256 checksum](https://github.com/MiroR007/Miro-Network-Pro/releases/tag/v1.9.1). The default `main` branch retains the older 1.8 source; the 1.9 source is available through the release tag. The new installer updates the existing 1.9 Preview installation; 1.8 may remain separate. Router-dependent functions still need validation.

## Features

- Identify connected and offline devices with icons and network addresses.
- Monitor available download, upload and per-device traffic measurements.
- Manage internet access and existing router access profiles where supported.
- Manage guest Wi-Fi and local Wi-Fi schedules.
- Review events, notifications and the network map.
- Organize website-filter drafts and device assignments.

## 1.9 interface screenshots

Captured directly from the demonstration interface using synthetic data. The screenshots illustrate the 1.9 preview and may differ from the latest patch.

![Network overview](https://raw.githubusercontent.com/MiroR007/Miro-Network-Pro/refs/heads/dev/1.9/docs/preview-dashboard.png)

| Device management | Website policies |
| --- | --- |
| ![Devices](https://raw.githubusercontent.com/MiroR007/Miro-Network-Pro/refs/heads/dev/1.9/docs/preview-devices.png) | ![Website policies](https://raw.githubusercontent.com/MiroR007/Miro-Network-Pro/refs/heads/dev/1.9/docs/preview-filtering.png) |
| **Event log** | **Guest network** |
| ![Event log](https://raw.githubusercontent.com/MiroR007/Miro-Network-Pro/refs/heads/dev/1.9/docs/preview-logs.png) | ![Guest Wi-Fi](https://raw.githubusercontent.com/MiroR007/Miro-Network-Pro/refs/heads/dev/1.9/docs/preview-guest.png) |

### Internet speed test

![Internet speed test — synthetic measurements](https://raw.githubusercontent.com/MiroR007/Miro-Network-Pro/refs/heads/dev/1.9/docs/preview-speed.png)

[See the original 1.8 screenshots](docs/) · [Open the full preview gallery](https://github.com/MiroR007/Miro-Network-Pro/tree/dev/1.9#screenshots)

## Getting started

### Run from source on Windows

1. Install Python 3 (tested with Python 3.13).
2. Download or clone the repository (`v1.9.1` tag for the current source, or `main` for the older 1.8 source).
3. Run `Start-Miro.cmd` or `python -X utf8 network.py`.
4. Connect to a router you are authorized to manage, with TR-064 access enabled.

Open `Miro-Preview.html` in a browser to explore without connecting to a router.

### Downloads

[Official releases](https://github.com/MiroR007/Miro-Network-Pro/releases). The older MSI package is unsigned and requires the MIRA-Runtime (Python) in LocalAppData. Source execution is available with normal Python. Keep Windows security protections enabled.

## Compatibility and limitations

- Device reading and some traffic measurements were tested on FRITZ!Box 7590 AX / FRITZ!OS 8.51. Availability depends on router firmware and permissions.
- Local schedules require a running host with Ethernet connectivity; the router's native scheduler can operate independently.
- Guest control and schedule recovery were tested with simulations; real-router validation is still required.
- Local website-filter drafts do not enforce automatic domain blocking. Actual filtering depends on router profiles and configuration.
- Standalone Android and direct remote management are not available in stable 1.8.

## Privacy and security

The server runs on localhost. Router credentials remain in session memory, and local preferences and logs are stored in the browser. Never publish private device information, real logs or credentials. Do not expose router management ports directly to the internet.

## Contributing

Run `python test_wifi18.py` for schedule and guest-network regression tests. `python build_msi.py` builds the legacy 1.8 MSI; it is not the 1.9 installer builder.

Report issues or propose improvements using GitHub Issues and Pull Requests.

## License

GNU General Public License v3.0 — see [LICENSE](LICENSE).

Miro Network Pro is an independent open-source project and is not affiliated with FRITZ!/AVM.
