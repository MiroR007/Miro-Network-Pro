# Miro Network Pro 1.9 — development checkpoint
Base: public 1.8 source. This branch is not a stable release and does not replace the local Windows project memory.

Implemented:
- Larger sidebar typography, language selector, Arabic (RTL), English, German and Kurdish Kurmanji (LTR).
- Translation catalog for navigation, login, dashboard, primary device/filter controls and update panel. Dynamic messages and secondary controls are not all translated; Kurdish needs native-speaker review. Router data and existing stored records are not intentionally translated.
- Stable-only release metadata check on successful connection and on demand. Fixed public HTTPS endpoint, no router credentials, no automatic downloads or execution. Official release link constructed from validated version tag.
- Six mocked release-selection tests and unchanged Wi-Fi scheduling regression tests pass. JavaScript syntax checked.
- Browser preview execution was attempted but the Chromium binary is missing in the available environment. No live router or Windows install validation performed.

Next: complete and audit translations, validate UI on desktop/phone, test on Fritz!Box, produce and test a standalone Windows installer; only then publish a stable release. Legacy build_msi.py is for 1.8 and must not be used to release 1.9.
