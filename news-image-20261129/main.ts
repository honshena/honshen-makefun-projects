import { copyFile, mkdir, stat } from "node:fs/promises";
import { join } from "node:path";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const illustration = new URL("./entry.png", import.meta.url);
const source = await stat(illustration);
if (!source.isFile() || source.size === 0) {
  throw new Error("The news illustration is missing or empty.");
}
await mkdir(outputDirectory, { recursive: true });
const destination = join(outputDirectory, "entry.png");
await copyFile(illustration, destination);
const written = await stat(destination);
if (written.size !== source.size) {
  throw new Error("The copied illustration has an unexpected size.");
}
