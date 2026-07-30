export const SEUIL_REUSSITE = 18;

function tableauxEgaux(a, b) {
  if (a.length !== b.length) return false;
  const aTries = [...a].sort((x, y) => x - y);
  const bTries = [...b].sort((x, y) => x - y);
  return aTries.every((valeur, index) => valeur === bTries[index]);
}

export function evaluerQuestionnaire(questions, reponses, seuil = SEUIL_REUSSITE) {
  const details = questions.map((question) => {
    const donnees = reponses[question.id] || [];
    return {
      q: question,
      given: donnees,
      isRight: tableauxEgaux(donnees, question.correct),
    };
  });

  const score = details.filter(({ isRight }) => isRight).length;
  const eliminatoryFailures = details
    .filter(({ q, isRight }) => q.eliminating && !isRight)
    .map(({ q }) => q.id);

  return {
    details,
    score,
    eliminatoryFailures,
    validated: score >= seuil && eliminatoryFailures.length === 0,
  };
}
