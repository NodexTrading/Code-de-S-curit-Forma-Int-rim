export const SEUIL_REUSSITE_BASE = 18;
export const TOTAL_QUESTIONS_BASE = 25;
export const SEUIL_REUSSITE = SEUIL_REUSSITE_BASE;
export const TAUX_REUSSITE_METIER = 0.5;

export function calculerSeuilReussite(total) {
  return Math.ceil(total * (SEUIL_REUSSITE_BASE / TOTAL_QUESTIONS_BASE));
}

export function calculerSeuilMetier(total) {
  return total > 0 ? Math.ceil(total * TAUX_REUSSITE_METIER) : 0;
}

function tableauxEgaux(a, b) {
  if (a.length !== b.length) return false;
  const aTries = [...a].sort((x, y) => x - y);
  const bTries = [...b].sort((x, y) => x - y);
  return aTries.every((valeur, index) => valeur === bTries[index]);
}

export function evaluerQuestionnaire(questions, reponses, seuil = calculerSeuilReussite(questions.length)) {
  const details = questions.map((question) => {
    const donnees = reponses[question.id] || [];
    return {
      q: question,
      given: donnees,
      isRight: tableauxEgaux(donnees, question.correct),
    };
  });

  const score = details.filter(({ isRight }) => isRight).length;
  const detailsMetier = details.filter(({ q }) => q.specialisee);
  const jobScore = detailsMetier.filter(({ isRight }) => isRight).length;
  const jobTotal = detailsMetier.length;
  const jobThreshold = calculerSeuilMetier(jobTotal);
  const jobValidated = jobTotal === 0 || jobScore >= jobThreshold;
  const eliminatoryFailures = details
    .filter(({ q, isRight }) => q.eliminating && !isRight)
    .map(({ q }) => q.id);

  return {
    details,
    score,
    jobScore,
    jobTotal,
    jobThreshold,
    jobValidated,
    eliminatoryFailures,
    validated: score >= seuil && jobValidated && eliminatoryFailures.length === 0,
  };
}
