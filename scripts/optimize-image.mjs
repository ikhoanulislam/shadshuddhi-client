import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const [source, destination, width = "1600"] =
  process.argv.slice(2);

if (!source || !destination) {
  console.error(
    "Usage: node scripts/optimize-image.mjs input.jpg output.webp 1600"
  );
  process.exit(1);
}

const maxWidth = Number(width);

if (!Number.isInteger(maxWidth) || maxWidth < 100) {
  throw new Error("Invalid image width");
}

if (path.resolve(source) === path.resolve(destination)) {
  throw new Error("Source and destination must be different");
}

await fs.mkdir(path.dirname(destination), {
  recursive: true,
});

const original = await fs.stat(source).catch(() => null);

if (!original || !original.isFile()) {
  console.error("IMAGE NOT FOUND:", source);
  console.error("Please provide an existing image file.");
  process.exit(1);
}

await sharp(source)
  .rotate()
  .resize({
    width: maxWidth,
    withoutEnlargement: true,
    fit: "inside",
  })
  .webp({
    quality: 88,
    effort: 6,
  })
  .toFile(destination);

const optimized = await fs.stat(destination);

console.log("IMAGE OPTIMIZED");
console.log("Source:", source);
console.log("Output:", destination);
console.log("Original:", Math.round(original.size / 1024), "KB");
console.log("Optimized:", Math.round(optimized.size / 1024), "KB");

