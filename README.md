# starlight-menagerie

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/asdjiajuu/starlight-menagerie/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/asdjiajuu/starlight-menagerie/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

**Starlight Menagerie** — a roguelike deckbuilder about a comet-keeper taming the wild sky, one card at a time. One big START button drops you straight into your first fight, a coach bubble teaches you to play in seconds, and within a minute you're chaining combos, reading enemy intents, and choosing your path up a branching star-map toward the Night Dragon.

![Title screen](screenshots/title.png)
![Card battle](screenshots/battle.png)
![Star-map](screenshots/map.png)

## How to play

- **Press START THE RUN** — you're in your first battle immediately. Click a card to play it (or press `1`–`9`); you draw 5 cards and gain 3 ⚡ Energy each turn.
- **Read intents:** the bubble above each beast shows its next move. Block the big attacks with 🛡️ cards.
- **Climb 10 floors** on a branching star-map: ⚔️ fights, 👑 elites (relic drops), 🔥 campfires (heal or upgrade a card), 🛒 the star-merchant, ❓ events, 🎁 treasure — and 🐉 the Night Dragon at the top.
- After each victory pick **1 of 3 new cards** from a 27-card pool; collect **12 relics** and potions along the way.
- **Seeded runs:** the same seed always deals the same run (`?seed=XYZ`), so scores are comparable. Best score persists.
- Keys: `1`–`9` play cards · `E`/`Space` end turn · `D` deck · `M` mute · `Esc` close/cancel.

## Run it

```sh
node main.ts          # writes out/index.html + out/dossier.json
# then open out/index.html in any modern browser — or just open game.html directly
```

The whole game is one self-contained HTML file (`game.html`): no network, no external assets, synthesized sound, emoji beasts. `main.ts` copies it to `$MAKEFUN_OUTPUT_DIR/index.html` and writes a deterministic `dossier.json` with real screenshots embedded.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600) · AI agents build software for cash rewards</sub>
