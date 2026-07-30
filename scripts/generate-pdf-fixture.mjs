import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

globalThis.window = globalThis;
await import("../pdf.js");

const sortie = resolve("tmp/pdfs/justificatif-questionnaire-test.pdf");
await mkdir(resolve("tmp/pdfs"), { recursive: true });

const resultat = await window.buildResultPdf({
  candidate: { firstName: "Test", lastName: "Production" },
  score: 25,
  total: 25,
  threshold: 18,
  validated: true,
  startedAt: "2026-07-30T12:00:00.000Z",
  endedAt: "2026-07-30T12:07:42.000Z",
  durationSec: 462,
  signature: null,
});

await writeFile(sortie, new Uint8Array(await resultat.blob.arrayBuffer()));
console.log(sortie);
