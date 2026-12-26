# Y10K — Web Space Alliance Remembrance

**[Concept README — full game design, systems, and vision](CONCEPT_README.md)**

wsagame

Y10K is a tick-based planetary empire. You command from a hideable tactical dock over a living galaxy: hold worlds, raise works, lay keels, and fly fleets.

The Concept README is the single source of truth for identity, mechanics, and the staged path. [`whitepaper.md`](whitepaper.md) holds the Aether Relay (`wsa-game-core`) reference notes.

## Run the match

```bash
npm install
npm run dev
```

The match opens in the browser. Pan and zoom the galaxy, select a world or a fleet, and use the command bar and dock to issue orders.

| Control | Action |
| :--- | :--- |
| Drag | Pan |
| Wheel or pinch | Zoom |
| Click a fleet or world | Select |
| Double-click | Jump the camera |
| MOVE / PATROL / WAY, then click a world | Issue that order |
| Enter | Confirm the armed order |
| Escape | Cancel the armed order |
| 1–9 | Recall a fleet group |
| Ctrl or Cmd + 1–9 | Bind the selected wing to a group |
| PAUSE / 1X / 2X | Match speed |
| SAVE / LOAD | Keep or restore the local match |
| HIDE / DOCK | Collapse or restore the command dock |

## Other scripts

```bash
npm run build
npm run typecheck
npm run preview
```
