import fs from "node:fs";
import sharp from "sharp";

const dir = "public/images/ingredients";

const ingredients = {
  almonds: ["Almonds nuts", "Shelled almonds", "Almond kernels", "Almond edible seeds"],
  pistachios: ["Pistachio nuts", "Pistacia vera"],
  cashews: ["Cashew nuts"],
  walnuts: ["Walnut kernels", "Juglans regia nuts"],
  dates: ["Date fruits"],
  raisins: ["Raisins", "Dried grapes"],
  "poppy-seeds": ["Poppy seed food", "Poppy seeds spice", "White poppy seeds", "Mohn Samen"]
};

const headers = {
  "User-Agent": "ShadShuddhiWebsite/1.0 (local image development)"
};

const wait = ms => new Promise(r => setTimeout(r, ms));

async function main() {
  fs.mkdirSync(dir, { recursive: true });

  const creditsPath = `${dir}/credits.json`;

  const credits = fs.existsSync(creditsPath)
    ? JSON.parse(fs.readFileSync(creditsPath, "utf8"))
    : [];

  for (const [name, queries] of Object.entries(ingredients)) {

    const output = `${dir}/${name}.webp`;

    if (fs.existsSync(output)) {
      console.log("EXISTS:", name);
      continue;
    }

    let downloaded = false;

    for (const query of queries) {
      try {
        const params = new URLSearchParams({
          action: "query",
          generator: "search",
          gsrsearch: query,
          gsrnamespace: "6",
          gsrlimit: "50",
          prop: "imageinfo",
          iiprop: "url|mime|extmetadata",
          iiurlwidth: "800",
          format: "json"
        });

        const res = await fetch(
          "https://commons.wikimedia.org/w/api.php?" + params,
          { headers }
        );

        if (!res.ok) {
          console.log("Search HTTP:", res.status);
          continue;
        }

        const data = await res.json();

        const pages = Object.values(data.query?.pages || {})
          .sort((a,b) => a.index - b.index);

        for (const page of pages) {
          const info = page.imageinfo?.[0];

          if (!info) continue;

          const meta = info.extmetadata || {};
          const license = meta.LicenseShortName?.value || "";

          if (!/^(CC BY(-SA)?\s|CC0|Public domain)/i.test(license)) {
            continue;
          }

          if (!/^image\/(jpeg|png|webp)$/.test(info.mime || "")) {
            continue;
          }

          try {
            const response = await fetch(
              info.thumburl || info.url,
              { headers }
            );

            if (!response.ok) {
              await wait(1500);
              continue;
            }

            await sharp(Buffer.from(await response.arrayBuffer()))
              .resize(700, 700, { fit: "cover" })
              .webp({ quality: 88 })
              .toFile(output);

            credits.push({
              image: name,
              title: page.title,
              source: info.descriptionurl,
              author: meta.Artist?.value,
              license,
              licenseUrl: meta.LicenseUrl?.value,
              modifications: "Resized, cropped and converted to WebP"
            });

            fs.writeFileSync(
              creditsPath,
              JSON.stringify(credits, null, 2)
            );

            console.log("SUCCESS:", name, page.title);
            downloaded = true;
            break;

          } catch {
            await wait(1500);
          }
        }

        if (downloaded) break;

      } catch (error) {
        console.log("ERROR:", name, error.message);
      }

      await wait(2000);
    }

    if (!downloaded) console.log("MISSING:", name);

    await wait(2000);
  }
}

main();


