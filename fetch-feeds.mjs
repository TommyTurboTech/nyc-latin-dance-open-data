#!/usr/bin/env node
// Download the three live CC BY 4.0 feeds next to this file so a Kaggle,
// Zenodo or Hugging Face upload carries real files, then sanity-check them.
//   node ops/outreach/open-dataset/fetch-feeds.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SITE = "https://dance-directory.com";
const FEEDS = [
  ["upcoming.json", "/data/upcoming.json"],
  ["venues.json", "/data/venues.json"],
  ["scene-report.csv", "/data/scene-report.csv"],
];

for (const [file, p] of FEEDS) {
  const res = await fetch(SITE + p, { headers: { "user-agent": "dance-directory-open-dataset/1.0" } });
  if (!res.ok) throw new Error(`${p} answered ${res.status}`);
  const body = await res.text();
  if (file.endsWith(".json")) {
    const j = JSON.parse(body);
    if (!/CC BY 4\.0/.test(j.license || "")) throw new Error(`${p} has no CC BY 4.0 license field`);
    const n = (j.events || j.venues || []).length;
    if (!n) throw new Error(`${p} is empty; do not upload an empty dataset`);
    console.log(`${file}: ${n} rows, as of ${j.asOf}`);
  } else {
    const rows = body.trim().split(/\r?\n/);
    if (rows.length < 2) throw new Error(`${p} has no rows`);
    console.log(`${file}: ${rows.length - 1} rows`);
  }
  fs.writeFileSync(path.join(HERE, file), body);
}
console.log("Ready to upload from", HERE);
