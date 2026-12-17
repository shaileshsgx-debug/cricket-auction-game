# Cricket Auction Game

Mobile-first offline cricket auction PWA for Android.

## Features
- 10 editable teams and configurable purse
- Add players by name, role and base price
- Live bidding with automatic increments
- Sold and unsold status
- Team purse tracking and results
- Local device storage and JSON backup
- PWA manifest and service worker for offline caching

## Publish
Upload `index.html`, `manifest.json`, `sw.js`, and `icon.svg` to the root of this GitHub repository. Then enable GitHub Pages from Settings → Pages → Deploy from a branch → `main` → `/ (root)`.

Note: localStorage data belongs to the browser/device where the auction is run. This version is an offline single-device auction controller.
