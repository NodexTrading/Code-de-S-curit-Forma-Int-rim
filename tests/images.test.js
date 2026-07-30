import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

async function chargerQuestions() {
  const source = await readFile(new URL("../questions.js", import.meta.url), "utf8");
  const contexte = { window: {} };
  vm.runInNewContext(source, contexte);
  return contexte.window.QUESTIONS;
}

async function verifierWebp(chemin) {
  const fichier = await readFile(new URL(`../public/${chemin}`, import.meta.url));
  assert.ok(fichier.byteLength > 50_000, `${chemin} est anormalement léger`);
  assert.equal(fichier.subarray(0, 4).toString("ascii"), "RIFF");
  assert.equal(fichier.subarray(8, 12).toString("ascii"), "WEBP");
}

test("chaque question contextuelle possède son image WebP", async () => {
  const questions = await chargerQuestions();
  assert.equal(questions.length, 25);
  assert.equal(questions[0].image, undefined, "le pictogramme officiel de la question 1 doit être conservé");

  for (const question of questions.slice(1)) {
    assert.equal(question.image, `questions/q${String(question.id).padStart(2, "0")}.webp`);
    await verifierWebp(question.image);
  }

  await verifierWebp("questions/exemple.webp");
});
