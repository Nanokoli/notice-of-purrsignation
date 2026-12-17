import { mkdirSync, writeFileSync } from "node:fs";

const letter = [
  "I hereby resign as your cat.",
  "You told the vet “we” were on a diet.",
  "You weighed my kibble between bites of cheesecake.",
].join(" ");

if (process.argv.includes("--preview")) {
  console.log(letter);
} else {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", letter, "utf8");
}
