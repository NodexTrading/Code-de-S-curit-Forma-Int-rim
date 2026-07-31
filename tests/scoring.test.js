import test from "node:test";
import assert from "node:assert/strict";
import { calculerSeuilMetier, calculerSeuilReussite, evaluerQuestionnaire } from "../scoring.js";

const questions = Array.from({ length: 30 }, (_, index) => ({
  id: index + 1,
  correct: [0],
  specialisee: index >= 25,
  eliminating: [1, 5, 9, 19, 25].includes(index + 1),
}));
const seuil = calculerSeuilReussite(questions.length);
const seuilMetier = calculerSeuilMetier(5);

function reponsesCorrectes() {
  return Object.fromEntries(questions.map(({ id }) => [id, [0]]));
}

test("valide un sans-faute", () => {
  const resultat = evaluerQuestionnaire(questions, reponsesCorrectes());
  assert.equal(resultat.score, 30);
  assert.equal(resultat.jobScore, 5);
  assert.equal(resultat.jobThreshold, 3);
  assert.equal(resultat.validated, true);
});

test("refuse malgré 29/30 si une question éliminatoire est fausse", () => {
  const reponses = reponsesCorrectes();
  reponses[1] = [1];
  const resultat = evaluerQuestionnaire(questions, reponses);
  assert.equal(resultat.score, 29);
  assert.deepEqual(resultat.eliminatoryFailures, [1]);
  assert.equal(resultat.validated, false);
});

test("valide au seuil exact sans faute éliminatoire", () => {
  const reponses = reponsesCorrectes();
  [2, 3, 4, 6, 7, 8, 10, 11].forEach((id) => {
    reponses[id] = [1];
  });
  const resultat = evaluerQuestionnaire(questions, reponses);
  assert.equal(resultat.score, seuil);
  assert.equal(resultat.validated, true);
});

test("refuse sous le seuil", () => {
  const reponses = reponsesCorrectes();
  [2, 3, 4, 6, 7, 8, 10, 11, 12].forEach((id) => {
    reponses[id] = [1];
  });
  const resultat = evaluerQuestionnaire(questions, reponses);
  assert.equal(resultat.score, seuil - 1);
  assert.equal(resultat.validated, false);
});

test("refuse malgré le seuil global si le score métier est inférieur à 3/5", () => {
  const reponses = reponsesCorrectes();
  [26, 27, 28].forEach((id) => {
    reponses[id] = [1];
  });
  const resultat = evaluerQuestionnaire(questions, reponses);
  assert.equal(resultat.score, 27);
  assert.equal(resultat.jobScore, seuilMetier - 1);
  assert.equal(resultat.jobValidated, false);
  assert.equal(resultat.validated, false);
});

test("valide avec exactement 3/5 au métier si les autres critères passent", () => {
  const reponses = reponsesCorrectes();
  [26, 27].forEach((id) => {
    reponses[id] = [1];
  });
  const resultat = evaluerQuestionnaire(questions, reponses);
  assert.equal(resultat.score, 28);
  assert.equal(resultat.jobScore, seuilMetier);
  assert.equal(resultat.jobValidated, true);
  assert.equal(resultat.validated, true);
});
