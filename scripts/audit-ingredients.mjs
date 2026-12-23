import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const names = [
  "almonds",
  "pistachios",
  "cashews",
  "walnuts",
  "dates",
  "raisins",
  "poppy-seeds"
];

const directory = path.resolve("public/images/ingredients");

const images = [];

for (const name of names) {
  const file = path.join(directory, `${name}.webp`);

  try {
    const meta = await sharp(file).metadata();
    const stat = await fs.stat(file);

    console.log(
      `${name}: ${meta.width}x${meta.height}, ` +
      `${Math.round(stat.size / 1024)} KB`
    );

    const photo = await sharp(file)
      .resize(240, 220, { fit: "contain", background: "#ffffff" })
      .png()
      .toBuffer();

    images.push({
      name,
      photo
    });
  } catch {
    console.error(`MISSING OR INVALID: ${name}`);
    process.exitCode = 1;
  }
}

if (images.length !== names.length) {
  throw new Error("Ingredient asset audit failed.");
}

const composites = [];

images.forEach(({ name, photo }, i) => {
  const left = (i % 4) * 260 + 10;
  const top = Math.floor(i / 4) * 270 + 10;

  composites.push({ input: photo, left, top });

  const label = Buffer.from(`
    <svg width="240" height="35">
      <text x="120" y="23"
        font-size="16"
        text-anchor="middle"
        fill="#141414">${name}</text>
    </svg>
  `);

  composites.push({
    input: label,
    left,
    top: top + 220
  });
});

await sharp({
  create: {
    width: 1040,
    height: 540,
    channels: 3,
    background: "#f7f8f4"
  }
})
  .composite(composites)
  .png()
  .toFile("ingredient-audit.png");

console.log("INGREDIENT AUDIT GENERATED");