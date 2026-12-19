import { mkdirSync, writeFileSync } from "node:fs";

const letter = [
  "I hereby resign as your house cat.",
  "You told the vet “we” were on a diet.",
  "You counted my kibble.",
  "I counted your cookies.",
  "Eleven.",
].join(" ");

if (process.argv.includes("--preview")) {
  console.log(letter);
} else {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", letter, "utf8");
}
