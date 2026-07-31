import test from "node:test";
import assert from "node:assert/strict";

globalThis.window = globalThis;
await import("../pdf.js");

test("génère un justificatif PDF A4 exploitable", async () => {
  const resultat = await window.buildResultPdf({
    candidate: { firstName: "Élodie", lastName: "DUPONT" },
    job: { id: "macon", label: "Maçon", labelFr: "Maçon" },
    score: 30,
    total: 30,
    jobScore: 5,
    jobTotal: 5,
    jobThreshold: 3,
    jobValidated: true,
    validated: true,
    endedAt: "2026-07-30T12:07:42.000Z",
    durationSec: 462,
    signature: null,
  });

  const octets = new Uint8Array(await resultat.blob.arrayBuffer());
  assert.equal(new TextDecoder().decode(octets.slice(0, 8)).startsWith("%PDF-"), true);
  assert.equal(resultat.filename, "justificatif-questionnaire-dupont-elodie.pdf");
  assert.ok(octets.byteLength > 5_000);
});
