# Development checkpoint — 20 December 2026

1.9.0-dev remains a separate preview.

Changes since the previous checkpoint: dashboard layout, website draft policies, categories and list sources, event-log filters, diagnostics, guest role discovery, remote web-link validation, M-Lab speed test and upload recovery, custom dialogs, Settings navigation, and expanded AR/EN/DE/Kurmanji localization (795 entries).

All seven JavaScript regression scripts and the Python scheduling, update and guest-discovery checks passed locally. The headless desktop visual test could not launch on this workstation. The preview screenshot workflow runs an isolated synthetic demo on GitHub Actions. No live router changes or successful live upload test were performed for this checkpoint. The unsigned installer must be built and checked by the existing Windows preview workflow.

The updater checks stable release metadata; it does not automatically download or install preview builds. Direct remote TR-064 and actual per-domain enforcement are not claimed. User-created names and raw router logs should remain in their original form.


## Public update 1.9.0
User approved publication after local preview testing. Version 1.9.0 includes a direct download link for future compatible releases, requiring an exact installer and checksum asset name. Same installation ID and local origin as 1.9 Preview. No automatic execution; Windows protection stays enabled.
