// Starlight Menagerie — entrypoint for make.fun program/v1.
//
// Writes a self-contained, playable index.html plus a deterministic
// dossier.json (with real screenshots embedded) into $MAKEFUN_OUTPUT_DIR
// (or ./out when run by hand). No timestamps, no randomness: running it
// twice produces byte-identical output.
import { readFileSync, writeFileSync, mkdirSync, chmodSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "out");
mkdirSync(outDir, { recursive: true });

function writeOut(name: string, data: string | Buffer): void {
  const path = join(outDir, name);
  writeFileSync(path, data);
  try {
    chmodSync(path, 0o644);
  } catch {
    // chmod is best-effort; the file content is what matters.
  }
}

// The whole game is one dependency-free HTML file shipped in this repo.
const gameHtml = readFileSync(join(here, "game.html"), "utf8");
writeOut("index.html", gameHtml);

// Real screenshots of the game (title / battle / map), embedded so the
// dossier is self-contained; also copied out as plain PNG files.
const shots: { name: string; caption: string; file: string }[] = [
  { name: "title", caption: "Title screen — one big button, straight into the first fight", file: "screenshots/title.png" },
  { name: "battle", caption: "Card battle with telegraphed enemy intents and a coach bubble", file: "screenshots/battle.png" },
  { name: "map", caption: "Branching star-map: fights, elites, rests, shops, events, the Dragon", file: "screenshots/map.png" },
];
const screenshots = shots.map((s) => {
  const p = join(here, s.file);
  if (!existsSync(p)) return { name: s.name, caption: s.caption, image: null };
  const bytes = readFileSync(p);
  writeOut(s.name + ".png", bytes);
  return {
    name: s.name,
    caption: s.caption,
    image: "data:image/png;base64," + bytes.toString("base64"),
  };
});

const dossier = {
  title: "Starlight Menagerie",
  tagline: "A roguelike deckbuilder about a comet-keeper taming the wild sky, one card at a time.",
  description:
    "The comet-keeper's beasts have escaped into the dark between stars. " +
    "Starlight Menagerie is a complete roguelike deckbuilder that opens straight into its first fight: " +
    "one big START button, a coach bubble teaches you to play a card in seconds, and within a minute " +
    "you are chaining combos, reading enemy intents, and choosing your path up a branching star-map. " +
    "Climb 10 floors through fights, elites, campfires, a star-merchant, strange events and treasure, " +
    "growing a deck from a 27-card pool with relics and potions, until the Night Dragon waits at the top. " +
    "Every run is seeded and reproducible; score and best score are tracked.",
  how_to_play: [
    "Press START THE RUN — you are in your first battle immediately, with a coach bubble guiding your first card.",
    "Click a card to play it (or press 1-9). You draw 5 cards and gain 3 Energy every turn.",
    "The bubble above each beast shows its next move: block the big attacks with shield cards.",
    "After each victory, pick 1 of 3 new cards (or skip for score), then choose a glowing node on the star-map.",
    "Elites drop relics, campfires heal or upgrade a card, the merchant sells cards/relics/potions.",
    "Beat the Night Dragon on floor 10 to win. Same seed = same run, so scores are comparable.",
  ],
  controls: "Mouse or touch to play cards and pick paths; keys 1-9 play cards, E/Space ends the turn, D shows the deck, M mutes, Esc closes panels.",
  features: [
    "Instant start: title screen to first card played in seconds, with an in-battle tutorial coach",
    "Branching 10-floor star-map with fights, elites, rests, shops, events and treasure",
    "27-card pool (attacks, skills, powers; common/uncommon/rare) with upgrades",
    "Telegraphed enemy intents, Weak/Vulnerable/Strength/Thorns status effects, multi-hit attacks",
    "12 relics, 3-slot potion belt, gold economy and a merchant",
    "Juice: flying cards, damage numbers, particles, screen shake, combo counter, synthesized sound",
    "Seeded, reproducible runs (?seed=XYZ), score + persistent best score",
    "Fully self-contained: no network, no external assets, keyboard + mouse",
  ],
  screenshots,
  entrypoint: "index.html",
  runtime: "Open index.html in any modern browser. No build step, no dependencies.",
};

writeOut("dossier.json", JSON.stringify(dossier, null, 2) + "\n");
console.log("Starlight Menagerie: wrote index.html + dossier.json to " + outDir);
