const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const entry = "I know I said you didn't have to come but I looked up every time the door opened.";
const outputDir = process.env.OUTPUT_DIR || '/output';
const entryPath = join(outputDir, 'entry.txt');

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, entry);
console.log(entry);
