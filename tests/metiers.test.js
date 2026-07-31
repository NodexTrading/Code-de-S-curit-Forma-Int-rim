import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";
import { calculerSeuilMetier, calculerSeuilReussite } from "../scoring.js";

async function chargerDonnees() {
  const [sourceQuestions, sourceMetiers] = await Promise.all([
    readFile(new URL("../questions.js", import.meta.url), "utf8"),
    readFile(new URL("../metiers.js", import.meta.url), "utf8"),
  ]);
  const contexte = { window: {} };
  vm.runInNewContext(sourceQuestions, contexte);
  vm.runInNewContext(sourceMetiers, contexte);
  return contexte.window;
}

test("chaque poste possède exactement cinq questions spécialisées", async () => {
  const { METIERS, QUESTIONS_METIERS } = await chargerDonnees();
  assert.equal(METIERS.length, 8);

  const ids = new Set();
  for (const metier of METIERS) {
    const questions = QUESTIONS_METIERS[metier.id];
    assert.equal(questions.length, 5, `${metier.id} doit avoir 5 questions`);

    for (const question of questions) {
      assert.equal(question.metier, metier.id);
      assert.equal(question.specialisee, true);
      assert.equal(ids.has(question.id), false, `identifiant dupliqué : ${question.id}`);
      ids.add(question.id);

      for (const langue of ["fr", "pt", "ar"]) {
        assert.ok(question[langue].question.length > 10);
        assert.ok(question[langue].options.length >= 3);
        assert.ok(question[langue].explanation.length > 10);
      }

      for (const reponse of question.correct) {
        assert.ok(reponse >= 0 && reponse < question.fr.options.length);
      }

      const image = await readFile(new URL(`../public/${question.image}`, import.meta.url));
      assert.equal(image.subarray(0, 4).toString("ascii"), "RIFF");
      assert.equal(image.subarray(8, 12).toString("ascii"), "WEBP");
    }
  }

  assert.equal(ids.size, 40);
});

test("un parcours candidat contient 30 questions avec un seuil de 22", async () => {
  const { QUESTIONS, QUESTIONS_METIERS, METIERS } = await chargerDonnees();
  for (const metier of METIERS) {
    const parcours = [...QUESTIONS, ...QUESTIONS_METIERS[metier.id]];
    assert.equal(parcours.length, 30);
    assert.equal(calculerSeuilReussite(parcours.length), 22);
    assert.equal(calculerSeuilMetier(QUESTIONS_METIERS[metier.id].length), 3);
  }
});
