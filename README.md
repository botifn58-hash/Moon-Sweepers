# Moon Sweepers — Lunar Operations

A browser-playable, Three.js 3D lunar cleanup prototype for GitHub Pages. This repository is an original implementation inspired by the broad lunar cleaning/automation premise; it is not the Steam game's original source, assets, or a claim of feature parity.

## Play

Open the GitHub Pages URL (or serve this folder from any static web server). Three.js is loaded from jsDelivr, so an internet connection is needed. Click **Start Shift** and click the canvas to capture the mouse.

- **WASD** move, **mouse** look, **Space** jump
- **Left mouse button** clean, **Q** cycle owned tools
- **E** interact with the depot/stations, **G** scan a sector
- **1** tool shop, **2** upgrades, **3** build mode, **M** sector map, **Tab** stats
- **N** helmet light, **B** magnetic boots, **R** return to North Station
- In build mode click to place; **R** rotates. Local save is automatic.

## Current playable systems

Real WebGL/Three.js first-person world; height-varied lunar terrain with rocks/craters and a canvas-textured dust layer that is erased where the player brushes; movement, jump and basic terrain/object collision; visible tool model and dust particles; capacity-limited collection; four station structures and depot; dollar economy and delivery; purchasable brushes and upgrades; sector survey/map; grid-snapped construction previews, placement and refund; solar network meter; robot vacuum/J.O.O.N.A.S. background operation; localStorage save; responsive touch movement and action buttons; Web Audio synthesized interaction sound hooks.

## Scope and limitations

This is a playable foundation, not a finished recreation of every feature in the request. Vehicle driving, complete factory logistics (working belt item simulation, pressure chamber/stone press chains), authored GLTF models, server-backed 16-player multiplayer, full mobile camera gestures, and broad menu/settings coverage still need implementation. Multiplayer is explicitly offline unless an external WebSocket service is supplied. No server is included or implied. Prices and progression are prototype values in **DOLLARS ($)**.

GitHub Pages is static hosting; it cannot host a multiplayer server. To enable online play, deploy a separately secured WebSocket backend and configure its URL in the client.
