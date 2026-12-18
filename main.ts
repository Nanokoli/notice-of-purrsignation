import { mkdirSync, writeFileSync } from "node:fs";

const letter = [
  "I hereby resign as your house cat.",
  "You told the vet I bite without warning.",
  "You captioned the warning “He thinks he’s so scary.”",
].join(" ");

if (process.argv.includes("--preview")) {
  console.log(letter);
} else {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", letter, "utf8");
}
