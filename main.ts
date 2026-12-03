import { mkdirSync, writeFileSync } from "node:fs";

// One Line Only: Your Cat's Honest Review of You
// The cat reviews its human like an employer who cannot quite fire staff.
const review =
  "I would fire him, but he knows where the treats are hidden, and I have grown fond of the warm spot he leaves.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
console.log(review);
