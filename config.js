// Configuration locale de l'espace responsable (PIN uniquement).
window.APP_CONFIG = {
  LS_KEY: "codesec_config_v2",
  DEFAULT_PIN: "2580",
  WORKER_URL: "https://codesec-mail.nzamouri08.workers.dev/",
  RECIPIENT: "toulon@forma-interim.fr",

  load() {
    try {
      const raw = localStorage.getItem(this.LS_KEY);
      if (!raw) return { pin: this.DEFAULT_PIN };
      const cfg = JSON.parse(raw);
      return { pin: cfg.pin || this.DEFAULT_PIN };
    } catch (e) {
      return { pin: this.DEFAULT_PIN };
    }
  },
  save(cfg) {
    localStorage.setItem(this.LS_KEY, JSON.stringify(cfg));
  }
};

// Envoi via Cloudflare Worker + Resend (PDF en pièce jointe directe).
window.sendResults = async function(payload, attachment) {
  const url = window.APP_CONFIG.WORKER_URL;
  const to = window.APP_CONFIG.RECIPIENT;
  if (!url) throw new Error("NO_WORKER_URL");

  // Ping de test (écran admin)
  if (payload.__ping) {
    const fd = new FormData();
    fd.append("to", to);
    fd.append("subject", "Questionnaire prévention BTP — Test de connexion");
    fd.append("message", "Ping de test — si tu reçois cet email, la connexion fonctionne ✓");
    const res = await fetch(url, { method: "POST", body: fd });
    const data = await res.json();
    if (!data.success) throw new Error(data.error || "Ping failed");
    return true;
  }

  const c = payload.candidate || {};
  const fullName = `${(c.lastName || "").toUpperCase()} ${c.firstName || ""}`.trim();
  const jobLabel = payload.job?.labelFr || payload.job?.label || "Poste non renseigné";
  const scoreStr = `${payload.score}/${payload.total}`;
  const jobScoreStr = `${payload.jobScore ?? 0}/${payload.jobTotal ?? 0}`;
  const status = payload.validated ? "VALIDÉ ✓" : "NON VALIDÉ ✕";

  const fd = new FormData();
  fd.append("to", to);
  fd.append("subject", `Questionnaire prévention BTP — ${fullName} — ${jobLabel} — ${scoreStr} — métier ${jobScoreStr} — ${status}`);
  fd.append("message", "Justificatif de résultat en pièce jointe.");
  if (attachment && attachment.blob) {
    fd.append("pdf", attachment.blob, attachment.filename || "justificatif-questionnaire.pdf");
  }

  const res = await fetch(url, { method: "POST", body: fd });
  const data = await res.json();
  if (!data.success) throw new Error(data.error || "Send failed");
  return true;
};
