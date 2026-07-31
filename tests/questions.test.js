import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

async function chargerBanqueComplete() {
  const [sourceQuestions, sourceMetiers] = await Promise.all([
    readFile(new URL("../questions.js", import.meta.url), "utf8"),
    readFile(new URL("../metiers.js", import.meta.url), "utf8"),
  ]);
  const contexte = { window: {} };
  vm.runInNewContext(sourceQuestions, contexte);
  vm.runInNewContext(sourceMetiers, contexte);
  return [
    ...contexte.window.QUESTIONS,
    ...Object.values(contexte.window.QUESTIONS_METIERS).flat(),
  ];
}

test("les 65 questions sont contextualisées et complètes dans les trois langues", async () => {
  const questions = await chargerBanqueComplete();
  assert.equal(questions.length, 65);
  assert.equal(new Set(questions.map(({ id }) => id)).size, 65);

  const reponsesCaricaturales = new Set(["rien", "décorer", "inutile", "aucun danger"]);

  for (const question of questions) {
    for (const langue of ["fr", "pt", "ar"]) {
      const contenu = question[langue];
      assert.ok(contenu.question.length >= 35, `${question.id}/${langue} manque de contexte`);
      assert.ok(contenu.explanation.length >= 35, `${question.id}/${langue} manque d’explication`);
      assert.ok(contenu.options.length >= 3 && contenu.options.length <= 4);
      assert.equal(contenu.options.length, question.fr.options.length);
    }

    for (const index of question.correct) {
      assert.ok(index >= 0 && index < question.fr.options.length);
    }

    for (const option of question.fr.options) {
      assert.equal(reponsesCaricaturales.has(option.trim().toLowerCase()), false);
    }
  }
});
