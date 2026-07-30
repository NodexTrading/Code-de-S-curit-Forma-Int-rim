import test from "node:test";
import assert from "node:assert/strict";
import { evaluerQuestionnaire, SEUIL_REUSSITE } from "../scoring.js";

const questions = Array.from({ length: 25 }, (_, index) => ({
  id: index + 1,
  correct: [0],
  eliminating: [1, 5, 9, 19, 25].includes(index + 1),
}));

function reponsesCorrectes() {
  return Object.fromEntries(questions.map(({ id }) => [id, [0]]));
}

test("valide un sans-faute", () => {
  const resultat = evaluerQuestionnaire(questions, reponsesCorrectes());
  assert.equal(resultat.score, 25);
  assert.equal(resultat.validated, true);
});

test("refuse malgré 24/25 si une question éliminatoire est fausse", () => {
  const reponses = reponsesCorrectes();
  reponses[1] = [1];
  const resultat = evaluerQuestionnaire(questions, reponses);
  assert.equal(resultat.score, 24);
  assert.deepEqual(resultat.eliminatoryFailures, [1]);
  assert.equal(resultat.validated, false);
});

test("valide au seuil exact sans faute éliminatoire", () => {
  const reponses = reponsesCorrectes();
  [2, 3, 4, 6, 7, 8, 10].forEach((id) => {
    reponses[id] = [1];
  });
  const resultat = evaluerQuestionnaire(questions, reponses);
  assert.equal(resultat.score, SEUIL_REUSSITE);
  assert.equal(resultat.validated, true);
});

test("refuse sous le seuil", () => {
  const reponses = reponsesCorrectes();
  [2, 3, 4, 6, 7, 8, 10, 11].forEach((id) => {
    reponses[id] = [1];
  });
  const resultat = evaluerQuestionnaire(questions, reponses);
  assert.equal(resultat.score, SEUIL_REUSSITE - 1);
  assert.equal(resultat.validated, false);
});
