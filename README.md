# IPL Cricket Auction Game — All-in-one update

## Included
- Android mobile-first PWA and offline cache
- IPL 2025 auction-list JSON (574 players)
- 10 IPL teams; choose one human team and 9 computer teams
- Easy / Medium / Hard AI bidding with purse, squad-size and overseas-player checks
- IPL 2025-style purse (₹120 crore), 25-player squad cap, 8 overseas cap
- Auctioneer speech announcements in English, Hindi or mixed mode using the device speech engine
- Manual human bids, AI bidding rounds, sold/unsold, purse dashboard, results and backup export

## Publish on GitHub Pages
Upload/replace `index.html`, `sw.js`, `manifest.json`, `icon.svg`, and `players-2025.json` in the repository root. Enable GitHub Pages from Settings → Pages → Deploy from a branch → main → /(root).

## Important limitations
- The uploaded player JSON has `photo: null` for players. This build shows role placeholders until real licensed player photos are supplied.
- The supplied files did not include official IPL team logo image files, so team initials/emoji are used.
- Speech uses Android/browser speech synthesis. Hindi/English voice availability offline depends on installed device voice packs; it is not a bundled guaranteed offline voice.
- AI bidding is game logic for entertainment, not an official IPL auction engine.
