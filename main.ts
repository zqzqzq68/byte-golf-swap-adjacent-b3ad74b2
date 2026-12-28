import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inputName = readdirSync(inputDirectory).find((name) =>
  name.endsWith(".in"),
);
if (inputName === undefined) {
  throw new Error("no input file found");
}
const text = readFileSync(join(inputDirectory, inputName), "utf8");
const swappedLines = text
  .split("\n")
  .map((line) => line.replace(/(.)(.)/gsu, "$2$1"));
const outputName = inputName.replace(/\.in$/, ".out");
writeFileSync(join(outputDirectory, outputName), swappedLines.join("\n"));
