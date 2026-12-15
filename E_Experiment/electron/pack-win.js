/**
 * Build Windows app folders (+ zip) from macOS without Wine.
 * Usage: node electron/pack-win.js [x64|arm64|all]
 */
const path = require("path");
const fs = require("fs");
const { execSync } = require("child_process");
const { packager } = require("@electron/packager");

const root = path.join(__dirname, "..");
const outDir = path.join(root, "dist");
const pkg = require(path.join(root, "package.json"));
const version = pkg.version || "1.0.0";

const arg = (process.argv[2] || "all").toLowerCase();
const arches =
  arg === "x64" ? ["x64"] : arg === "arm64" ? ["arm64"] : ["x64", "arm64"];

async function main() {
  fs.mkdirSync(outDir, { recursive: true });

  const paths = await packager({
    dir: root,
    name: "SEARCH XC",
    appVersion: version,
    platform: "win32",
    arch: arches,
    out: outDir,
    overwrite: true,
    asar: true,
    prune: true,
    // Runtime only needs electron/main.js + www/. Electron itself is injected by packager.
    ignore: [
      /^\/node_modules($|\/)/,
      /^\/platforms($|\/)/,
      /^\/plugins($|\/)/,
      /^\/dist($|\/)/,
      /^\/images($|\/)/,
      /^\/res($|\/)/,
      /^\/typings($|\/)/,
      /^\/\.git($|\/)/,
      /^\/electron\/pack-win\.js$/,
      /^\/config\.xml$/,
      /^\/jsconfig\.json$/,
      /^\/package-lock\.json$/,
      /README\.md$/,
      /\.DS_Store$/,
      /\.npmignore$/,
      /\.gitignore$/,
    ],
  });

  console.log("Packaged:");
  paths.forEach(function (p) {
    console.log("  " + p);
  });

  for (var i = 0; i < paths.length; i++) {
    var folder = paths[i];
    var base = path.basename(folder);
    var archMatch = base.match(/win32-(x64|arm64)/);
    var arch = archMatch ? archMatch[1] : "win";
    var zipName = "SEARCH-XC-" + version + "-Windows-" + arch + ".zip";
    var zipPath = path.join(outDir, zipName);
    if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);
    // ditto preserves Windows executable bits better than zip(1) on macOS
    execSync('ditto -c -k --sequesterRsrc --keepParent "' + folder + '" "' + zipPath + '"', {
      stdio: "inherit",
    });
    console.log("Created " + zipPath);
  }

  console.log("\nCopy the zip to the Windows tablet, unzip, and run \"SEARCH XC.exe\".");
}

main().catch(function (err) {
  console.error(err);
  process.exit(1);
});
