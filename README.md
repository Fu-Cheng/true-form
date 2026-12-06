# True Form

A 2.5D browser fighting game. Pick a fighter and take on the CPU, a friend on the same computer, or a friend online.

Play it at **https://fu-cheng.github.io/true-form/** (password required).

## Online play
1. Choose **Online** on the right-hand card and press **Create room**. A 4-letter code appears.
2. Your friend opens the same page, chooses **Online**, enters the code and presses **Join**.
3. Each of you picks a fighter; the host presses **FIGHT!**

Both browsers run the fight at 60 fps and exchange only key presses (rollback netcode), so your own moves respond instantly. Players connect directly with WebRTC; the free PeerJS server is used only to find each other. A few networks (some offices, schools or phone hotspots) block direct connections.

## Controls
| | Player 1 | Player 2 |
|---|---|---|
| Move / jump / crouch | A D / W / S | ← → / ↑ / ↓ |
| Punch / kick / chi | J / K / L | , / . / / |

The full move list is on the in-game **How to play** page.

## Files
This repository holds only the built game page:
- `index.html`: the whole game
- `three.min.js`: three.js r128 (MIT)
- `vendor/GLTFLoader.js`: three.js glTF loader (MIT)
- `vendor/peerjs.min.js`: PeerJS 1.5.5 (MIT)
- `sw.js`, `version.json`, `manifest.webmanifest`, `icon-*.png`: Home Screen app support; the page reloads itself when `version.json` changes
