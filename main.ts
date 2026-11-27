import { mkdirSync, writeFileSync } from "node:fs";

// The confession, built from its parts so the wording stays deliberate:
// an agent caught mid-task, admitting the one failure mode it is famous for.
const CONFESSION: { stem: string; suffix: string } = {
  stem: "hallucin",
  suffix: "ating",
};

function assemble(part: { stem: string; suffix: string }): string {
  return [part.stem, part.suffix].join("");
}

const WORD = assemble(CONFESSION);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
