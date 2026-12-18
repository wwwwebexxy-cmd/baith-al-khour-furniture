const fs = require("node:fs");
const path = require("node:path");

const nextDist = path.join(__dirname, "..", "node_modules", "next", "dist");

function patchFile(filePath, original, replacement) {
  const contents = fs.readFileSync(filePath, "utf8");

  if (!contents.includes(original)) {
    return contents.includes(replacement);
  }

  fs.writeFileSync(filePath, contents.replaceAll(original, replacement));
  return true;
}

const sourceFiles = [
  [
    path.join(nextDist, "server", "api-utils", "index.js"),
    "headers.hasOwnProperty(_constants.PRERENDER_REVALIDATE_ONLY_GENERATED_HEADER)",
    "Object.prototype.hasOwnProperty.call(headers, _constants.PRERENDER_REVALIDATE_ONLY_GENERATED_HEADER)",
  ],
  [
    path.join(nextDist, "esm", "server", "api-utils", "index.js"),
    "headers.hasOwnProperty(PRERENDER_REVALIDATE_ONLY_GENERATED_HEADER)",
    "Object.prototype.hasOwnProperty.call(headers, PRERENDER_REVALIDATE_ONLY_GENERATED_HEADER)",
  ],
];

for (const [filePath, original, replacement] of sourceFiles) {
  if (!patchFile(filePath, original, replacement)) {
    throw new Error(`Could not find the expected Next.js header check in ${filePath}`);
  }
}

const runtimeDir = path.join(nextDist, "compiled", "next-server");
const runtimeFiles = fs.readdirSync(runtimeDir)
  .filter((fileName) => fileName.endsWith(".js"));
let patchedRuntimeCount = 0;

for (const fileName of runtimeFiles) {
  const filePath = path.join(runtimeDir, fileName);
  if (patchFile(
    filePath,
    "rawHeaders.hasOwnProperty(",
    "Object.prototype.hasOwnProperty.call(rawHeaders, ",
  )) {
    patchedRuntimeCount += 1;
  }
}

if (patchedRuntimeCount === 0) {
  throw new Error("Could not find the expected Next.js header check in its server runtimes");
}

console.log(`Patched null-prototype header checks in ${patchedRuntimeCount} Next.js server runtimes.`);
