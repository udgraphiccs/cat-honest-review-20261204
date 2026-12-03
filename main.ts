import { mkdirSync, writeFileSync } from "node:fs";

// One Line Only: Your Cat's Honest Review of You
// The cat reviews its human like an employer who cannot quite fire staff:
// the dismissal is drafted, then treats and the warm spot argue him back.
const dismissal = "I would fire him";
const reprieve =
  "but he knows where the treats are hidden, and I have grown fond of the warm spot he leaves";
const review = `${dismissal}, ${reprieve}.`;
if (review.length < 1 || review.length > 120) {
  throw new Error(`review is ${review.length} characters, outside the 1-120 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
console.log(review);
