// The 3-Ingredient Home Recipe That Tastes Expensive
// One line, at most 160 characters. Three cheap ingredients — gnocchi,
// butter, sage — and the one trick that makes it taste like fine dining:
// leaving the gnocchi completely undisturbed in foaming butter until it
// turns mahogany, so the butter browns and the sage crisps in it.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Crispy gnocchi, brown butter, sage: fry gnocchi undisturbed in foaming butter till mahogany, add sage to crisp, spoon over — a $28 entrée from a $4 bag.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
