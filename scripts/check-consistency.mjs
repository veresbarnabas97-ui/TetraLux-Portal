#!/usr/bin/env node
// TetraLux Portal consistency checker. No dependencies, no network.
// Usage: node scripts/check-consistency.mjs [repoRoot]
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = process.argv[2] || process.cwd();
const errors = [];
const warnings = [];

const CANON = {
  mint: "5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3",
  treasury: "4iubzdpP14Mo32iRseD7nZEhP1RVLWjjwbsh228uBk3z",
  collection: "4d7R6FU4E7rrjU8Yfj24ffTNAEBgEVBBCNCdB3BihEKw",
  lockUnlock: "2027-12-20",
  freezeUntil: "2027-04-20",
  snapshotAt: "2026-12-25",
  links: [
    "https://www.instagram.com/tetralux1",
    "https://x.com/TetraL4212",
    "https://t.me/TetraLuxGroup",
    "https://t.me/TetraLux00",
    "https://t.me/TetraLuxBot",
    "https://tetracomics.veres-barnabas97.workers.dev",
  ],
};
// Phrases that must not be promised on official surfaces (case-insensitive).
const FORBIDDEN = [
  /guaranteed\s+(yield|profit|return)/i,
  /garantált\s+(hozam|nyereség)/i,
  /future\s+(chapters?|vip)/i,
  /jövőbeli\s+(fejezet|vip)/i,
  /has_animation["']?\s*[:=]\s*true/i,
  /10[-\s]?(second|másodperces?)\s+HD\s+animation/i,
];

function read(rel) {
  const p = join(root, rel);
  return existsSync(p) ? readFileSync(p, "utf8") : null;
}
function lineOf(text, idx) {
  return text.slice(0, idx).split("\n").length;
}
function requireIn(rel, text, needle, label) {
  if (text === null) return;
  const idx = text.indexOf(needle);
  if (idx === -1) errors.push(`${rel}: missing ${label} (${needle})`);
}
function forbidIn(rel, text) {
  if (text === null) return;
  for (const re of FORBIDDEN) {
    const m = text.match(re);
    if (m) errors.push(`${rel}:${lineOf(text, m.index)}: forbidden promise "${m[0]}"`);
  }
}

// --- ecosystem.json ---
const ecoText = read("ecosystem.json");
let eco = null;
if (ecoText === null) errors.push("ecosystem.json: missing");
else {
  try { eco = JSON.parse(ecoText); } catch (e) { errors.push(`ecosystem.json: invalid JSON: ${e.message}`); }
}
if (eco) {
  const eq = (label, got, want) => {
    if (got !== want) errors.push(`ecosystem.json: ${label} = ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`);
  };
  eq("snapshot_at", eco.snapshot_at, CANON.snapshotAt);
  if (!Array.isArray(eco.snapshot_sources) || eco.snapshot_sources.length === 0)
    errors.push("ecosystem.json: snapshot_sources missing/empty");
  eq("stability_freeze_until", eco.stability_freeze_until, CANON.freezeUntil);
  eq("stake_point_unlock_at", eco.stake_point_unlock_at, CANON.lockUnlock);
  eq("token.ca", eco.token?.ca, CANON.mint);
  eq("token.treasury_wallet", eco.token?.treasury_wallet, CANON.treasury);
  eq("nft.collection_mint", eco.nft?.collection_mint, CANON.collection);
  eq("nft.max_supply", eco.nft?.max_supply, 100);
  const locks = eco.tokenomics_pillars?.stakepoint_locks || {};
  eq("locks.nominal_tlx", locks.nominal_tlx, 2000000);
  eq("locks.net_locked_tlx", locks.net_locked_tlx, 1960000);
  eq("locks.unlock_at", locks.unlock_at, CANON.lockUnlock);
  const c = eco.comics || {};
  eq("comics.chapters", c.chapters, 10);
  eq("comics.total_pages", c.total_pages, 109);
  eq("comics.free_pages", c.free_pages, "1-49");
  eq("comics.paid_pages", c.paid_pages, "50-109");
  eq("comics.has_animation", c.has_animation, false);
  const prices = c.pricing_usd || {};
  for (let i = 1; i <= 10; i++) eq(`comics.pricing_usd.part_${i}`, prices[`part_${i}`], i <= 4 ? 0 : 1);
  eq("comics.pricing_usd.paid_total", prices.paid_total, 6);
  const socials = Object.values(eco.socials || {}).join(" ");
  for (const link of CANON.links.slice(0, 5))
    if (!socials.includes(link)) errors.push(`ecosystem.json: socials missing ${link}`);
}

// --- index.html ---
const index = read("index.html");
if (index === null) errors.push("index.html: missing");
else {
  requireIn("index.html", index, CANON.mint, "TLX mint");
  requireIn("index.html", index, CANON.snapshotAt, "snapshot date");
  for (const link of CANON.links) requireIn("index.html", index, link, "official link");
  for (const needle of ["109", "1,960,000", "2,000,000"])
    requireIn("index.html", index, needle, "canonical figure");
  if (!/10\s*(rész|part|fejezet|chapter)/i.test(index))
    errors.push("index.html: TetraComics 10 chapters/parts not stated");
  // target=_blank must carry rel protection
  for (const m of index.matchAll(/<a\b[^>]*target="_blank"[^>]*>/gi)) {
    if (!/rel="[^"]*noopener[^"]*noreferrer[^"]*"/.test(m[0]))
      errors.push(`index.html:${lineOf(index, m.index)}: target=_blank without noopener noreferrer`);
  }
  forbidIn("index.html", index);
  requireIn("index.html", index, 'href="css/portal.css"', "compiled portal CSS");
  if (index.includes("@tailwindcss/browser"))
    errors.push("index.html: Tailwind browser runtime must not be loaded; use css/portal.css");
  if (!existsSync(join(root, "css", "portal.css")))
    errors.push("css/portal.css: missing compiled stylesheet");
}

// --- docs that exist ---
for (const rel of ["ADDRESS-REGISTRY.md", "SECURITY.md", "RUNBOOK.md", "README.md"]) {
  const text = read(rel);
  if (text === null) { warnings.push(`${rel}: not present (skipped)`); continue; }
  forbidIn(rel, text);
}
const registry = read("ADDRESS-REGISTRY.md");
if (registry !== null) {
  requireIn("ADDRESS-REGISTRY.md", registry, CANON.mint, "TLX mint");
  requireIn("ADDRESS-REGISTRY.md", registry, CANON.treasury, "treasury");
  requireIn("ADDRESS-REGISTRY.md", registry, CANON.collection, "collection");
}

// --- NFT metadata (DIAMOND/metadata/001.json..100.json) ---
const metaDir = join(root, "DIAMOND", "metadata");
if (!existsSync(metaDir)) warnings.push("DIAMOND/metadata: not present (skipped)");
else {
  const files = readdirSync(metaDir).filter((f) => /^\d{3}\.json$/.test(f)).sort();
  if (files.length !== 100) errors.push(`DIAMOND/metadata: ${files.length} numbered files, expected 100`);
  files.forEach((f, i) => {
    const serial = String(i + 1).padStart(3, "0");
    if (f !== `${serial}.json`) errors.push(`DIAMOND/metadata: expected ${serial}.json, found ${f}`);
    let meta;
    try { meta = JSON.parse(readFileSync(join(metaDir, f), "utf8")); }
    catch (e) { errors.push(`DIAMOND/metadata/${f}: invalid JSON: ${e.message}`); return; }
    const blob = JSON.stringify(meta);
    if (!blob.includes(serial)) errors.push(`DIAMOND/metadata/${f}: serial ${serial} not found in metadata`);
    forbidIn(`DIAMOND/metadata/${f}`, blob);
  });
}

for (const w of warnings) console.log(`WARN ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`ERROR ${e}`);
  console.error(`\nConsistency check FAILED with ${errors.length} error(s).`);
  process.exit(1);
}
console.log("Consistency check OK.");
