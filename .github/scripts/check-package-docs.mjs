// Offline checks for the package pages. No npm install, project imports or registry calls.
import { readFileSync, existsSync } from "node:fs";
import { dirname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const read = name => readFileSync(resolve(root, name), "utf8");
const wrappers = ["angular", "react", "vue", "svelte"].map(f => `fastgrid-${f}`);
const starters = [...wrappers, "fastgrid-html"].map(w => `create-${w}`);
const published = [...wrappers, ...starters, "create-fastgrid"];
const repo = "coqsoft/fastgrid-frameworks";
const raw = `https://raw.githubusercontent.com/${repo}/main/`;
const github = `https://github.com/${repo}/blob/main/`;
const npm = "https://www.npmjs.com/package/";
const errors = [];
const fail = (name, message) => errors.push(`${name}: ${message}`);
const checkFull = process.argv.includes("--built");
const images = new Set();

function checkPage(path, isPackage) {
   const text = read(path);
   const prose = text.replace(/^```[^\n]*\r?\n[\s\S]*?^```\s*$/gm, "");
   if ((text.match(/^```/gm) || []).length % 2) fail(path, "Unclosed code fence");
   if ((prose.match(/^# /gm) || []).length !== 1) fail(path, "Expected a single main title");
   if (/https:\/\/img.shields.io\/npm\/d[wmy]\//.test(prose)) fail(path, "Unexpected downloads badge");
   if (/\b(?:npx|npm (?:install|exec)) fastgrid(?=[@\s`]|$)/m.test(text))
      fail(path, "The private detector is not an npm command");

   for (const [, url] of prose.matchAll(/\]\(([^)\s]+)\)/g)) {
      if (url.startsWith("#")) continue;
      if (url.startsWith(npm) && !published.includes(url.slice(npm.length)))
         fail(path, `Unknown package link ${url}`);
      if (url.startsWith(raw) || url.startsWith(github)) {
         const target = url.slice(url.startsWith(raw) ? raw.length : github.length);
         if (!existsSync(resolve(root, target))) fail(path, `Missing ${target}`);
      } else if (!url.startsWith("https://")) {
         if (isPackage) fail(path, `Use absolute links for npm: ${url}`);
         const target = resolve(root, dirname(path), url.split("#")[0]);
         if (!target.startsWith(resolve(root) + sep) || !existsSync(target))
            fail(path, `Missing local link ${url}`);
      }
   }
   for (const [, alt, url] of prose.matchAll(/!\[([^\]]*)\]\(([^)\s]+)\)/g)) {
      if (!alt.trim()) fail(path, "Image needs alt text");
      if (!url.endsWith(".png")) continue;
      const target = url.startsWith(raw) ? url.slice(raw.length) : url;
      if (!/^\.github\/images\/[a-z0-9-]+\.png$/.test(target)) fail(path, `Unexpected screenshot ${target}`);
      else images.add(target);
   }
   return text;
}

const home = checkPage("README.md", false);
checkPage("PERFORMANCE.md", false);
checkPage("CHANGELOG.md", false);
checkPage("fastgrid/README.md", false);
if (!JSON.parse(read("fastgrid/package.json")).private) fail("fastgrid", "Review public package list");

for (const name of published) {
   const pkg = JSON.parse(read(`${name}/package.json`));
   const text = checkPage(`${name}/README.md`, true);
   if (pkg.private || pkg.name !== name || pkg.repository?.directory !== name)
      fail(name, "Check package identity or repository.directory");
   if (!pkg.description?.trim() || !pkg.keywords?.length || new Set(pkg.keywords).size !== pkg.keywords.length)
      fail(name, "Missing metadata or duplicate keywords");
   if (!text.includes(`![npm version](https://img.shields.io/npm/v/${name}.svg)](${npm}${name})`))
      fail(name, "Missing or misdirected npm badge");
   if (!home.includes(`(${name}/README.md)`)) fail(name, "Root README does not link to this package");
   for (const file of ["README.md", "LICENSE.md", "NOTICE.md"]) {
      if (!pkg.files.includes(file) || !existsSync(resolve(root, name, file))) fail(name, `Check ${file}`);
   }
   for (const word of ["evaluation", "commercial", "fastgrid-column-sets.png", "fastsheet-"]) {
      if (!text.toLowerCase().includes(word)) fail(name, `Missing ${word}`);
   }
   if (wrappers.includes(name)) {
      for (const value of [`npm install ${name}`, `npm create ${name}@latest`, `${npm}create-${name}`, `${name}/registered`])
         if (!text.includes(value)) fail(name, `Missing ${value}`);
   } else {
      const init = name.replace(/^create-/, "");
      if (!text.includes(`npm create ${init}@latest`)) fail(name, "Wrong npm create command");
      if (pkg.bin?.[name] !== `${name}.${name === "create-fastgrid" ? "mjs" : "js"}` || !existsSync(resolve(root, name, pkg.bin[name]))) fail(name, "Missing CLI entry");
      if (wrappers.includes(init) && !text.includes(`${npm}${init})`)) fail(name, "Wrapper link missing");
      if (starters.includes(name)) {
         const list = pkg.files.filter(f => !f.includes("."));
         const table = [...text.matchAll(/^\| (\d+) \| `([^`]+)` \|/gm)].map(m => `${m[1]}:${m[2]}`);
         const cli = read(`${name}/${name}.js`);
         const menu = [...cli.matchAll(/console\.log\("  (\d+) - ([\w-]+) /g)].map(m => `${m[1]}:${m[2]}`);
         if (!list.length || list.map((t, i) => `${i+1}:${t}`).join() !== table.join() || menu.join() !== table.join())
            fail(name, "Check template list, CLI menu and README table");
         if (!text.includes(`Node.js ${pkg.engines.node.replace(/^>=/, "")}+`)) fail(name, "Node version mismatch");
         for (const [, t] of text.matchAll(/--template ([\w-]+)/g))
            if (!list.includes(t)) fail(name, `Unknown template ${t}`);
      }
   }
   if (checkFull) for (const entry of pkg.files)
      if (!existsSync(resolve(root, name, entry))) fail(name, `Missing build or template path ${entry}`);
}

for (const image of images) {
   const path = resolve(root, image);
   if (!existsSync(path) || readFileSync(path).subarray(0, 8).toString("hex") !== "89504e470d0a1a0a")
      fail(image, "Missing PNG or invalid signature");
}
if (errors.length) {
   console.error(errors.join("\n"));
   process.exitCode = 1;
} else {
   console.log(`OK: ${published.length} public package pages, local CLI, overview, guides and ${images.size} screenshots.`);
}
