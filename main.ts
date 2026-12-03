import { mkdirSync as makeDir, writeFileSync as writeText } from "node:fs";
const opening = "Next week, Mercury retrograde:";
const middle = "you'll pay $14 gas to claim $3,";
const ending = "then call the difference community.";
const horoscope = [opening, middle, ending].join(" ");
makeDir("/output", { recursive: true });
writeText("/output/entry.txt", horoscope + "\n", "utf8");
console.log(horoscope);
