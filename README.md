# IPL Auction Arena 2025

Offline-first Android PWA. Extract the ZIP and upload all files/folders to the GitHub Pages repository root.

## Included
- 574-player IPL 2025 auction database (`players-2025.json`).
- 10 IPL franchise logos and IPL league branding.
- Player-headshot based PWA icons (192px and 512px).
- Four-step pre-auction flow: choose team, review retained squad, build player-priority strategy, review and start.
- Franchise colour theme, priority autocomplete, and live strategy tracker (✓ acquired, + unplanned purchase, − missed target).
- Local device storage, AI bidding, manual bid/pass, live purses, auction results and offline cache.

## Install/update
1. Extract the ZIP.
2. Upload/replace `index.html`, `sw.js`, `manifest.json`, `players-2025.json`, `icon.svg`, `README.md`, and the complete `assets` folder in the GitHub repository root.
3. Commit changes. Open the GitHub Pages URL and refresh. If an old version remains, clear the installed PWA/site cache or open the URL in an incognito tab once.

## 2018 dataset
The app currently includes the 2025 player database only. A genuine 2018 player data file has not been supplied, so 2018 players have not been fabricated or included. Add the 2018 source file before enabling that dataset.

## Notes
- Voice uses the speech voices available on the device/browser; quality and offline availability depend on Android's installed speech engine.
- This is an independent auction simulator, not an official IPL product.
