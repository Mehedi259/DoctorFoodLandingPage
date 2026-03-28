import { Stitch, StitchToolClient } from "@google/stitch-sdk";
import { createWriteStream, mkdirSync, writeFileSync } from "fs";
import https from "https";

const API_KEY = "AQ.Ab8RN6LL_TIUxbPAvvh0DH978LUTZWjjeprGuhfgCnCmUBMY2Q";
const PROJECT_ID = "6408806464084804923";
const SCREEN_ID = "1121721471894ecf8d7949266c9926ed";

async function downloadUrl(url, dest) {
  return new Promise((resolve, reject) => {
    function get(u) {
      https.get(u, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          get(res.headers.location);
        } else {
          const file = createWriteStream(dest);
          res.pipe(file);
          file.on("finish", resolve);
          file.on("error", reject);
        }
      }).on("error", reject);
    }
    get(url);
  });
}

async function fetchText(url) {
  return new Promise((resolve, reject) => {
    function get(u) {
      https.get(u, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          get(res.headers.location);
        } else {
          let data = '';
          res.on('data', chunk => data += chunk);
          res.on('end', () => resolve(data));
          res.on('error', reject);
        }
      }).on("error", reject);
    }
    get(url);
  });
}

async function main() {
  const client = new StitchToolClient({ apiKey: API_KEY });
  const sdk = new Stitch(client);
  const project = sdk.project(PROJECT_ID);

  mkdirSync("assets", { recursive: true });

  console.log(`\n🌐 Fetching: FoodDoctor AI Landing Page (${SCREEN_ID})`);
  try {
    const screen = await project.getScreen(SCREEN_ID);

    const imgUrl = await screen.getImage();
    console.log(`   🖼  Image URL: ${imgUrl}`);
    await downloadUrl(imgUrl, "assets/landing-preview.png");
    console.log(`   ✅ Saved image → assets/landing-preview.png`);

    const htmlUrl = await screen.getHtml();
    console.log(`   💻 HTML  URL: ${htmlUrl}`);
    const html = await fetchText(htmlUrl);
    writeFileSync("index.html", html, "utf-8");
    console.log(`   ✅ Saved HTML → index.html`);

    console.log(`\n🎉 Done!`);
  } catch (err) {
    console.error(`   ❌ Error: ${err.message}`);
  }
  await client.close();
}

main();
