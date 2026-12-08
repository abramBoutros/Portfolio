const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "build");

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

fs.copyFileSync(
  path.join(root, "public", "holding.html"),
  path.join(outDir, "index.html")
);

for (const asset of ["favicon.ico", "robots.txt", "sitemap.xml", "llms.txt", "og-image.png", "abramboutrosindexnow2026.txt"]) {
  const src = path.join(root, "public", asset);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(outDir, asset));
  }
}

console.log("Built temporary holding page + SEO assets into build/");
