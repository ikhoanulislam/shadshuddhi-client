import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const directory = path.resolve("public/images/products");

const files = await fs.readdir(directory);

let originalTotal = 0;
let optimizedTotal = 0;

for (const file of files) {
  if (!file.toLowerCase().endsWith(".webp")) continue;

  const source = path.join(directory, file);
  const stat = await fs.stat(source);

  if (!stat.isFile()) continue;

  const metadata = await sharp(source).metadata();

  const buffer = await sharp(source)
    .rotate()
    .resize({
      width: file === "hero.webp" ? 1600 : 1200,
      height: file === "hero.webp" ? 1600 : 1200,
      fit: "inside",
      withoutEnlargement: true
    })
    .webp({
      quality: 90,
      effort: 6
    })
    .toBuffer();

  originalTotal += stat.size;

  if (buffer.length < stat.size) {
    await fs.writeFile(source, buffer);
    optimizedTotal += buffer.length;
  } else {
    optimizedTotal += stat.size;
  }

  console.log(
    `${file}: ${metadata.width}x${metadata.height} | ` +
    `${(stat.size / 1024).toFixed(1)} KB -> ` +
    `${(Math.min(stat.size, buffer.length) / 1024).toFixed(1)} KB`
  );
}

console.log("\nIMAGE AUDIT COMPLETE");
console.log("Original:", (originalTotal / 1024).toFixed(1), "KB");
console.log("Optimized:", (optimizedTotal / 1024).toFixed(1), "KB");

if (originalTotal > 0) {
  console.log(
    "Saved:",
    ((1 - optimizedTotal / originalTotal) * 100).toFixed(1) + "%"
  );
}