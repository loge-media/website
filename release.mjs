// Puts the download links of a published release into dist/release.js: node release.mjs v0.3.0-rc.1
//
// It reads loge-release.json under the release's own tag. GitHub's "latest" skips test versions, and a browser cannot
// read the file from another site, so this happens once, before the site is published. When anything is missing or does
// not fit, dist/release.js stays as it was. Format: docs/release.md, "The download manifest", in loge-media/loge.
import { writeFileSync } from "node:fs";

const BASE = process.env.LOGE_RELEASES || "https://github.com/loge-media/loge/releases/download"; // another one: for tests
const SYSTEMS = ["macos-arm64", "windows-x64", "linux-x64"];
const tag = process.argv[2] || "";
const stop = (why) => {
  console.error(`dist/release.js not changed: ${why}`);
  process.exit(1);
};

if (!/^v\d+\.\d+\.\d+(-[a-z]+\.\d+)?$/.test(tag)) stop("name the tag, for example v0.3.0-rc.1.");
const version = tag.slice(1);
const from = `${BASE}/${tag}/loge-release.json`;
const answer = await fetch(from).catch((e) => stop(`${from}: ${e.cause?.message || e.message}`));
if (answer.status === 404) stop(`there is no published release ${tag} (or it has no manifest).`);
if (!answer.ok) stop(`${from} answers ${answer.status}.`);
const m = await answer.json().catch(() => stop("the manifest is not valid JSON."));
if (m.schema !== 1) stop(`unknown manifest schema ${m.schema}.`);
if (m.tag !== tag || m.version !== version) stop(`the manifest is of ${m.tag}.`);
if (m.dryRun !== false) stop("the manifest is of a dry run, its files were never published.");

const packages = {};
for (const system of SYSTEMS) {
  const p = m.packages?.find((x) => x.id === `desktop-${system}`);
  if (!p) {
    console.warn(`No package for ${system}: the site will say so.`);
    continue;
  }
  if (typeof p.url !== "string" || !p.url.startsWith(`${BASE}/${tag}/`) || !/^[\w.+-]+$/.test(p.url.slice(`${BASE}/${tag}/`.length)))
    stop(`unexpected address for ${system}: ${p.url}`);
  if (!/^[0-9a-f]{64}$/.test(p.sha256) || !(p.size > 0)) stop(`no checksum or size for ${system}.`);
  const file = await fetch(p.url, { method: "HEAD" }).catch((e) => stop(`${p.url}: ${e.cause?.message || e.message}`));
  if (!file.ok) stop(`${p.url} answers ${file.status}.`);
  if (Number(file.headers.get("content-length")) !== p.size) stop(`${p.url} has another size than the manifest says.`);
  // A Mac app opens without a detour only when Apple has notarised it, too
  const signed = p.signing?.status === "signed" && (system !== "macos-arm64" || /, notarised/.test(p.signing.detail));
  packages[system] = { url: p.url, size: p.size, sha256: p.sha256, signed };
}
if (!Object.keys(packages).length) stop("the manifest has no Desktop package.");
const image = `ghcr.io/loge-media/loge-server:${version}`;
if (!m.packages.some((x) => x.id === "server-docker" && x.image === image)) stop(`the manifest does not name the image ${image}.`);

writeFileSync(
  new URL("dist/release.js", import.meta.url),
  `// Written by release.mjs from the manifest of a release. packages is null until that release is published.\nconst RELEASE = ${JSON.stringify({ version, packages })};\n`,
);
for (const [system, p] of Object.entries(packages)) console.log(`${system}: ${p.url} (${p.signed ? "signed" : "not signed"})`);
