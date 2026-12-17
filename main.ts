import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Tests Passed Locally (prod disagreed. Loudly.)";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(entry);
console.log(entry.length + " chars");
