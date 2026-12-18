// Midnight Pantry Rescue Recipe Cards — make.fun entry.
// Writes one recipe card (target 600-950 chars, gate cap 1000) to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic, no network, no deps.
//
// Draft options considered:
// A) Sardine-tomato pasta — flavourful, but tinned fish divides a tired
//    cook and needs a second pan decision (drain the oil or not?).
// B) Chickpea "tuna" smash on toast — no cooking, but reads as a snack,
//    and mashing to the right texture is hard to specify exactly.
// C) Chili-peanut noodles (chosen) — every ingredient is a true cupboard
//    staple, the sauce ratio is memorable (2 tbsp peanut butter : 1 tbsp
//    soy : 2 tsp each vinegar and sugar), one pot plus the eating bowl,
//    and hot pasta water is the rescue trick that makes it glossy.
// Pro tip choice: "leave it slightly too saucy" beats generic garnish
// advice because peanut sauce visibly tightens as it cools — the exact
// failure a midnight cook hits on the last bites.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const card = `Midnight Chili-Peanut Noodles (serves 1, 10 min, one pot)
Ingredients: 100g spaghetti/instant noodles, 2 tbsp peanut butter (or tahini), 1 tbsp soy sauce, 2 tsp rice vinegar/lemon juice, 2 tsp sugar/honey, 1-2 tsp chili flakes, 1 tbsp neutral oil, 1/2 tsp garlic powder, handful frozen peas (optional).
1. Boil noodles in salted water until just tender; peas in for last 1 min. Save 150ml pasta water; drain.
2. In your eating bowl, whisk peanut butter, soy, vinegar, sugar, garlic powder + 3 tbsp hot pasta water until pourable.
3. Heat oil in empty pot 30 sec; off heat, stir chili flakes 10 sec until fragrant, not brown.
4. Add noodles, peas and sauce; toss 30 sec, loosening with pasta water 1 tbsp at a time until glossy.
Pro tip: leave it slightly too saucy - it tightens as it cools, so the last bite stays silky, not claggy. Crushed peanuts/crisps on top if handy.`;

// Validation: length gate plus structural checks so a future edit cannot
// silently drop the ingredients, a numbered step, or the pro tip.
const required = ["Ingredients:", "1.", "2.", "3.", "4.", "Pro tip:"];
const missing = required.filter((marker) => !card.includes(marker));
if (card.length < 600 || card.length > 950 || !card.trim()) {
  throw new Error(`card out of range: ${card.length} chars (want 600-950)`);
}
if (missing.length > 0) {
  throw new Error(`card missing sections: ${missing.join(", ")}`);
}
if (card !== card.trim() || /[ \t]+\n/.test(card) || card.includes("\r")) {
  throw new Error("card formatting: trim edges, no trailing spaces or CR");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), card + "\n", "utf8");
console.log(`wrote entry.txt (${card.length} chars + newline)`);
