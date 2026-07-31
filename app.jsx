import React, { useEffect, useRef, useState } from "react";
import { calculerSeuilMetier, calculerSeuilReussite, evaluerQuestionnaire } from "./scoring.js";

const EXAMPLE_Q = {
  id: "example", type: "single", category: "EXEMPLE", icon: "school", image: "questions/exemple.webp",
  fr: { question: "Sur le chantier, qui est responsable de ta sécurité ?",
    options: ["Seulement le chef", "Seulement toi", "Toi ET toute l'équipe", "Personne"] },
  pt: { question: "No estaleiro, quem é responsável pela tua segurança?",
    options: ["Só o chefe", "Só tu", "Tu E toda a equipa", "Ninguém"] },
  ar: { question: "في الورشة، من المسؤول عن سلامتك؟",
    options: ["الرئيس فقط", "أنت فقط", "أنت وكل الفريق", "لا أحد"] },
  correct: [2]
};

function SpeakerIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 10v4h4l5 4V6l-5 4z"/><path d="M17 9a4 4 0 010 6"/>
  </svg>;
}
function ArrowIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <path d="M5 12h14M13 6l6 6-6 6"/>
  </svg>;
}
function LogoMark() {
  return <img src="logo.png" alt="logo" />;
}

function speak(text, lang) {
  try {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === "fr" ? "fr-FR" : lang === "pt" ? "pt-PT" : "ar-SA";
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  } catch (e) {}
}
function stopSpeak() { try { window.speechSynthesis?.cancel(); } catch (e) {} }

function fmtDate(d) {
  if (!d) return "";
  const pad = n => String(n).padStart(2, "0");
  return `${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function App() {
  const I18N = window.I18N;
  const [stage, setStage] = useState("lang");
  const [lang, setLang] = useState("fr");
  const [metierId, setMetierId] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selection, setSelection] = useState([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [signatureData, setSignatureData] = useState(null);
  const [sendStatus, setSendStatus] = useState("idle"); // idle | sending | ok | err
  const [adminOpen, setAdminOpen] = useState(false);
  const [pdfData, setPdfData] = useState(null); // { blob, filename }

  useEffect(() => {
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    document.documentElement.setAttribute("lang", lang);
  }, [lang]);

  useEffect(() => stopSpeak, []);

  const t = I18N[lang];
  const metiers = window.METIERS || [];
  const metier = metiers.find(({ id }) => id === metierId) || null;
  const questions = [
    ...(window.QUESTIONS || []),
    ...((window.QUESTIONS_METIERS && window.QUESTIONS_METIERS[metierId]) || []),
  ];
  const seuilReussite = calculerSeuilReussite(questions.length);
  const totalQuestionsMetier = questions.filter(({ specialisee }) => specialisee).length;
  const seuilMetier = calculerSeuilMetier(totalQuestionsMetier);

  function pickLang(l) {
    setLang(l);
    setMetierId("");
    setStage("job");
  }

  function pickMetier(id) {
    setMetierId(id);
    setStage("identity");
  }

  function submitIdentity() {
    if (!firstName.trim() || !lastName.trim() || !privacyAccepted) return;
    setStage("intro");
  }

  function toggleOpt(i, isMulti) {
    if (isMulti) setSelection(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]);
    else setSelection([i]);
  }

  function askValidate() {
    stopSpeak();
    if (selection.length === 0) return;
    setShowConfirm(true);
  }

  function confirmValidate() {
    setShowConfirm(false);
    if (stage === "example") {
      setSelection([]);
      setStartTime(new Date());
      setStage("test");
      setCurrentIdx(0);
      setAnswers({});
      return;
    }
    const q = questions[currentIdx];
    const newAnswers = { ...answers, [q.id]: selection };
    setAnswers(newAnswers);
    setSelection([]);
    if (currentIdx + 1 >= questions.length) {
      setEndTime(new Date());
      setStage("signature");
    } else setCurrentIdx(currentIdx + 1);
  }

  function compute(ans = answers) {
    return evaluerQuestionnaire(questions, ans);
  }

  function hardReset() {
    stopSpeak();
    setStage("lang"); setMetierId(""); setFirstName(""); setLastName("");
    setPrivacyAccepted(false);
    setCurrentIdx(0); setAnswers({}); setSelection([]);
    setStartTime(null); setEndTime(null);
    setSignatureData(null); setSendStatus("idle");
    setPdfData(null);
  }

  async function submitSignature(dataUrl) {
    setSignatureData(dataUrl);
    setSendStatus("sending");
    const {
      details,
      score,
      jobScore,
      jobTotal,
      jobThreshold,
      jobValidated,
      validated,
      eliminatoryFailures,
    } = compute();
    const payload = {
      candidate: { firstName, lastName },
      job: metier ? {
        id: metier.id,
        label: metier.labels[lang] || metier.labels.fr,
        labelFr: metier.labels.fr,
      } : null,
      language: lang,
      startedAt: startTime?.toISOString(),
      endedAt: endTime?.toISOString() || new Date().toISOString(),
      durationSec: startTime ? Math.round(((endTime||new Date()) - startTime)/1000) : null,
      score, total: questions.length, threshold: seuilReussite,
      jobScore, jobTotal, jobThreshold, jobValidated,
      validated,
      eliminatoryFailures,
      signature: dataUrl,
      answers: details.map(({ q, given, isRight }) => ({
        id: q.id,
        question: q.fr.question,
        category: q.category,
        type: q.type,
        given,
        givenLabels: given.map(x => q[lang].options[x]),
        correct: q.correct,
        correctLabels: q.correct.map(x => q[lang].options[x]),
        isRight
      }))
    };

    // 1) Génération du justificatif PDF
    let attachment = null;
    try {
      if (window.buildResultPdf) {
        const { blob, filename } = await window.buildResultPdf(payload);
        attachment = { blob, filename };
        setPdfData({ blob, filename });
      }
    } catch (e) {
      console.warn("PDF build failed", e);
    }

    // 2) Envoi au service sécurisé avec le PDF en pièce jointe
    try {
      const testLocal = ["127.0.0.1", "localhost"].includes(window.location.hostname)
        && new URLSearchParams(window.location.search).has("test-local");
      if (!testLocal) await window.sendResults(payload, attachment);
      setSendStatus("ok");
    } catch (e) {
      console.warn("Send failed", e);
      setSendStatus("err");
    }
    setStage("result");
  }

  function downloadPdf() {
    if (!pdfData) return;
    const url = URL.createObjectURL(pdfData.blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = pdfData.filename || "justificatif-questionnaire.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="app">
      <LogoCorner onLongPress={() => setAdminOpen(true)} />

      {stage === "lang" && <LangScreen onPick={pickLang} />}
      {stage === "job" && <JobScreen t={t} lang={lang} metiers={metiers} onPick={pickMetier} onBack={() => setStage("lang")} />}
      {stage === "identity" && <IdentityScreen t={t} firstName={firstName} lastName={lastName} setFirstName={setFirstName} setLastName={setLastName} privacyAccepted={privacyAccepted} setPrivacyAccepted={setPrivacyAccepted} onSubmit={submitIdentity} onBack={() => setStage("job")} metier={metier} lang={lang} />}
      {stage === "intro" && <IntroScreen t={t} firstName={firstName} metier={metier} total={questions.length} threshold={seuilReussite} jobTotal={totalQuestionsMetier} jobThreshold={seuilMetier} onNext={() => { setSelection([]); setStage("example"); }} />}
      {stage === "example" && (
        <QuestionScreen t={t} lang={lang} q={EXAMPLE_Q} idx={0} total={0} selection={selection} toggleOpt={toggleOpt} onValidate={askValidate} isExample />
      )}
      {stage === "test" && (
        <QuestionScreen t={t} lang={lang} q={questions[currentIdx]} idx={currentIdx} total={questions.length} selection={selection} toggleOpt={toggleOpt} onValidate={askValidate} />
      )}
      {stage === "signature" && (
        <SignatureScreen t={t} firstName={firstName} lastName={lastName} metier={metier} lang={lang} onSubmit={submitSignature} sendStatus={sendStatus} />
      )}
      {stage === "result" && (
        <ResultScreen t={t} lang={lang} metier={metier} results={compute()} firstName={firstName} lastName={lastName} startTime={startTime} endTime={endTime} sendStatus={sendStatus} onDetail={() => setStage("detail")} onPrint={downloadPdf} />
      )}
      {stage === "detail" && (
        <DetailScreen t={t} lang={lang} metier={metier} results={compute()} firstName={firstName} lastName={lastName} startTime={startTime} signatureData={signatureData} onBack={() => setStage("result")} onPrint={downloadPdf} />
      )}
      {showConfirm && <ConfirmModal t={t} onCancel={() => setShowConfirm(false)} onConfirm={confirmValidate} />}
      {adminOpen && <AdminModal t={t} onClose={() => setAdminOpen(false)} onNewTest={() => { setAdminOpen(false); hardReset(); }} />}
    </div>
  );
}

function LogoCorner({ onLongPress }) {
  // Hidden long-press target in top-right corner for admin access
  const tRef = useRef(null);
  function start() {
    tRef.current = setTimeout(onLongPress, 2000);
  }
  function cancel() { if (tRef.current) clearTimeout(tRef.current); }
  return (
    <div className="admin-hotspot" onMouseDown={start} onMouseUp={cancel} onMouseLeave={cancel}
      onTouchStart={start} onTouchEnd={cancel} onTouchCancel={cancel}
      aria-label="admin" title="" />
  );
}

function BrandHeader({ title, sub }) {
  return (
    <div className="brand-hero">
      <div className="brand-mark"><img src="forma-mark.png" alt="" /></div>
      <div className="brand-name"><span className="b">FORMA</span> <span className="o">INTERIM</span></div>
      <h1 className="app-title">{title}</h1>
      <p className="app-lede">{sub}</p>
    </div>
  );
}

const LANG_CODES = { fr: "FR", pt: "PT", ar: "DZ" };

function LangScreen({ onPick }) {
  const I18N = window.I18N;
  return (
    <div className="screen screen-lang">
      <div className="lang-brand-panel">
        <BrandHeader title="Questionnaire de prévention BTP" sub="Choisis ta langue · Escolhe a tua língua · اختر لغتك" />
        <div className="lang-preview" aria-hidden="true">
          <img src="questions/exemple.webp" alt="" />
          <div className="lang-preview-shade" />
          <div className="lang-preview-meta">
            <span>Prévention BTP</span>
            <strong>25 Q · FR / PT / العربية</strong>
          </div>
        </div>
      </div>
      <div className="card lang-card">
        <div className="lang-list">
          {Object.values(I18N).map(l => (
            <button key={l.code} className="lang-row" onClick={() => onPick(l.code)}>
              <span className="lang-code">{LANG_CODES[l.code] || l.code.toUpperCase()}</span>
              <span className="lang-name" style={l.code === "ar" ? { fontFamily: "'Noto Sans Arabic', sans-serif" } : undefined}>{l.name}</span>
              <span className="lang-arrow">→</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function JobScreen({ t, lang, metiers, onPick, onBack }) {
  return (
    <div className="screen screen-job">
      <BrandHeader title={t.chooseJob} sub={t.chooseJobSub} />
      <div className="card job-card">
        <button className="lang-pill" onClick={onBack}>← {t.backLang}</button>
        <div className="job-grid">
          {metiers.map((metier) => (
            <button key={metier.id} className="job-row" onClick={() => onPick(metier.id)}>
              <span className="job-icon" aria-hidden="true">{metier.icone}</span>
              <span className="job-copy">
                <strong>{metier.labels[lang] || metier.labels.fr}</strong>
                <small>{t.jobExtra}</small>
              </span>
              <span className="job-arrow" aria-hidden="true">→</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function IdentityScreen({ t, firstName, lastName, setFirstName, setLastName, privacyAccepted, setPrivacyAccepted, onSubmit, onBack, metier, lang }) {
  const canGo = firstName.trim() && lastName.trim() && privacyAccepted;
  const metierLabel = metier?.labels[lang] || metier?.labels.fr || "";
  return (
    <div className="screen screen-form">
      <BrandHeader title={t.appTitle} sub={t.appSub} />
      <div className="card">
        <button className="lang-pill" onClick={onBack}>← {t.backJob} : {metierLabel}</button>
        <h2 className="h2">{t.identity}</h2>
        <div className="field">
          <label className="label" htmlFor="first-name">{t.firstName}</label>
          <input className="input" id="first-name" type="text" value={firstName} onChange={e => setFirstName(e.target.value)} placeholder={t.firstNamePh} autoComplete="given-name" />
        </div>
        <div className="field">
          <label className="label" htmlFor="last-name">{t.lastName}</label>
          <input className="input" id="last-name" type="text" value={lastName} onChange={e => setLastName(e.target.value)} placeholder={t.lastNamePh} autoComplete="family-name" />
        </div>
        <details className="privacy-notice">
          <summary>{t.privacySummary}</summary>
          <p>{t.privacyText}</p>
        </details>
        <label className="privacy-check">
          <input type="checkbox" checked={privacyAccepted} onChange={e => setPrivacyAccepted(e.target.checked)} />
          <span>{t.privacyAcknowledge}</span>
        </label>
        <button className="btn btn-primary" disabled={!canGo} onClick={onSubmit}>
          {t.continue} <ArrowIcon />
        </button>
      </div>
    </div>
  );
}

function IntroScreen({ t, firstName, metier, total, threshold, jobTotal, jobThreshold, onNext }) {
  const lignes = t.introLines.map((ligne) => ligne
    .replace("{total}", String(total))
    .replace("{threshold}", String(threshold))
    .replace("{jobTotal}", String(jobTotal))
    .replace("{jobThreshold}", String(jobThreshold)));
  return (
    <div className="screen screen-intro">
      <BrandHeader title={t.introTitle} sub={`${firstName} · ${t.appSub}`} />
      <div className="card">
        <div className="selected-job">
          <span className="selected-job-icon" aria-hidden="true">{metier?.icone}</span>
          <span>
            <small>{t.selectedJob}</small>
            <strong>{metier?.labels[t.code] || metier?.labels.fr}</strong>
          </span>
        </div>
        <ul className="intro-list">
          {lignes.map((l, i) => (
            <li key={i}>
              <span className="intro-list-ic">{i + 1}</span>
              <span>{l}</span>
            </li>
          ))}
        </ul>
        <button className="btn btn-accent" onClick={onNext}>
          {t.iGotIt} <ArrowIcon />
        </button>
      </div>
    </div>
  );
}

function QuestionScreen({ t, lang, q, idx, total, selection, toggleOpt, onValidate, isExample }) {
  const isMulti = q.type === "multi";
  const can = selection.length > 0;
  const qText = q[lang].question;
  const imageQuestion = q.image || null;
  const picto = imageQuestion ? null : (q.picto || null);
  const photo = (window.PHOTOS && window.PHOTOS[q.icon]) || null;
  const illusHtml = (window.ILLUS && window.ILLUS[q.icon]) || window.ILLUS.warning;

  function playAudio() {
    speak([qText, ...q[lang].options].join(". "), lang);
  }

  const pct = total > 0 ? Math.round((idx / total) * 100) : 0;

  return (
    <div className="screen screen-question" key={q.id}>
      {!isExample && (
        <div className="progress">
          <div className="progress-top">
            <span>{t.progress}</span>
            <span className="progress-counter">{idx + 1} / {total}</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: pct + "%" }} />
          </div>
        </div>
      )}
      {isExample && (
        <div className="tuto-banner">
          <span className="tuto-ic">★</span>
          <div>
            <strong>{t.exampleTitle}</strong>
            <small>{t.exampleSub}</small>
          </div>
        </div>
      )}

      <div className="card question-card">
        <div className={"q-photo" + (picto ? " q-photo-picto" : imageQuestion ? " q-photo-scene" : "")}>
          {imageQuestion ? (
            <img src={imageQuestion} alt="" aria-hidden="true" loading="eager" className="q-scene-img"
              onError={(e) => { e.target.style.display="none"; e.target.parentNode.classList.add("q-photo-fallback"); e.target.parentNode.insertAdjacentHTML("beforeend", illusHtml); }} />
          ) : picto ? (
            <img src={picto} alt={q.category} loading="eager" className="q-picto-img"
              onError={(e) => { e.target.style.display="none"; e.target.parentNode.classList.add("q-photo-fallback"); e.target.parentNode.insertAdjacentHTML("beforeend", illusHtml); }} />
          ) : photo ? (
            <>
              <img src={photo.src} alt={photo.alt} loading="eager"
                onError={(e) => { e.target.style.display="none"; e.target.parentNode.classList.add("q-photo-fallback"); e.target.parentNode.insertAdjacentHTML("beforeend", illusHtml); }} />
              <div className="q-photo-overlay" />
            </>
          ) : (
            <div dangerouslySetInnerHTML={{ __html: illusHtml }} />
          )}
          <div className="q-num">{q.category}</div>
          <button className="audio-btn" onClick={playAudio} aria-label="audio">
            <SpeakerIcon />
          </button>
        </div>

        <div className="q-content">
          {q.specialisee && (
            <div className="job-question-badge">＋ {t.jobQuestion}</div>
          )}
          <h2 className="q-text">{qText}</h2>

          {isMulti ? (
            <div className="q-hint multi">
              <span>☑</span><span>{t.multiLabel}</span>
            </div>
          ) : (
            <div className="q-hint">→ {t.singleHint}</div>
          )}

          {isMulti && selection.length > 0 && (
            <div className="count-chip">
              ✓ {t.youChecked} {selection.length} {selection.length > 1 ? t.answers : t.answer}
            </div>
          )}

          <div className="q-choices">
            {q[lang].options.map((opt, i) => {
              const sel = selection.includes(i);
              return (
                <button key={i} className={`q-choice ${sel ? "selected" : ""}`} onClick={() => toggleOpt(i, isMulti)}>
                  <span className="q-letter">{isMulti ? (sel ? "✓" : String.fromCharCode(65 + i)) : String.fromCharCode(65 + i)}</span>
                  <span className="q-choice-text">{opt}</span>
                </button>
              );
            })}
          </div>

          <button className="btn btn-accent" disabled={!can} onClick={onValidate}>
            {isExample ? t.start : (idx + 1 === total ? t.finalQuestion : t.next)}
            <ArrowIcon />
          </button>
        </div>
      </div>
    </div>
  );
}

function ConfirmModal({ t, onCancel, onConfirm }) {
  return (
    <div className="modal-back" onClick={onCancel}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-ic">?</div>
        <h3>{t.confirmTitle}</h3>
        <p>{t.confirmText}</p>
        <div className="btn-row">
          <button className="btn btn-ghost" onClick={onCancel}>{t.cancel}</button>
          <button className="btn btn-accent" onClick={onConfirm}>{t.validate}</button>
        </div>
      </div>
    </div>
  );
}

function SignatureScreen({ t, firstName, lastName, metier, lang, onSubmit, sendStatus }) {
  const canvasRef = useRef(null);
  const [hasDrawn, setHasDrawn] = useState(false);
  const drawingRef = useRef(false);
  const lastRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.max(1, window.devicePixelRatio || 1);
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#0F2B4A";
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, rect.width, rect.height);
  }, []);

  function pos(e) {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches?.[0] || e.changedTouches?.[0];
    const cx = touch ? touch.clientX : e.clientX;
    const cy = touch ? touch.clientY : e.clientY;
    return { x: cx - rect.left, y: cy - rect.top };
  }
  function onStart(e) {
    e.preventDefault();
    drawingRef.current = true;
    lastRef.current = pos(e);
    const ctx = canvasRef.current.getContext("2d");
    ctx.beginPath();
    ctx.moveTo(lastRef.current.x, lastRef.current.y);
  }
  function onMove(e) {
    if (!drawingRef.current) return;
    e.preventDefault();
    const p = pos(e);
    const ctx = canvasRef.current.getContext("2d");
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    lastRef.current = p;
    if (!hasDrawn) setHasDrawn(true);
  }
  function onEnd() { drawingRef.current = false; }

  function clear() {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext("2d");
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
    setHasDrawn(false);
  }

  function submit() {
    if (!hasDrawn) return;
    const dataUrl = canvasRef.current.toDataURL("image/png");
    onSubmit(dataUrl);
  }

  const sending = sendStatus === "sending";

  return (
    <div className="screen screen-signature">
      <BrandHeader title={t.signTitle} sub={t.signSub} />
      <div className="card">
        <div className="candidate-info" style={{marginBottom: 16}}>
          <small>{t.candidate}</small>
          <strong>{lastName.toUpperCase()} {firstName}</strong>
          <div className="candidate-job">{metier?.labels[lang] || metier?.labels.fr}</div>
        </div>
        <div className="sig-wrap">
          <canvas ref={canvasRef} className="sig-canvas"
            onMouseDown={onStart} onMouseMove={onMove} onMouseUp={onEnd} onMouseLeave={onEnd}
            onTouchStart={onStart} onTouchMove={onMove} onTouchEnd={onEnd} onTouchCancel={onEnd} />
          <div className="sig-baseline"><span>✕</span></div>
        </div>
        {!hasDrawn && <div className="q-hint" style={{color: "var(--ko)"}}>⚠ {t.signRequired}</div>}
        <div className="btn-row" style={{marginTop: 14}}>
          <button className="btn btn-ghost" onClick={clear} disabled={sending}>↻ {t.signClear}</button>
          <button className="btn btn-accent" onClick={submit} disabled={!hasDrawn || sending}>
            {sending ? t.sending : t.signSubmit} {!sending && <ArrowIcon />}
          </button>
        </div>
      </div>
    </div>
  );
}

function ResultScreen({ t, lang, metier, results, firstName, lastName, startTime, endTime, sendStatus, onDetail, onPrint }) {
  const {
    score,
    jobScore,
    jobTotal,
    jobThreshold,
    jobValidated,
    validated,
    eliminatoryFailures,
  } = results;
  const total = results.details.length;
  const ok = validated;
  const pct = Math.round((score / total) * 100);
  const wrong = total - score;
  return (
    <div className="screen screen-result">
      <div className="hero-result">
        <div className="label">{t.result}</div>
        <div className="score-big">{score}<span className="denom">/{total}</span></div>
        <div className={`badge ${ok ? "" : "ko"}`}>
          {ok ? "✓ " + t.validated : "✕ " + t.refused} · {pct}%
        </div>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card kpi-green">
          <div className="kpi-label">{t.right}</div>
          <div className="kpi-value">{score}</div>
        </div>
        <div className="kpi-card kpi-red">
          <div className="kpi-label">{t.wrong}</div>
          <div className="kpi-value">{wrong}</div>
        </div>
        <div className="kpi-card kpi-orange kpi-job">
          <div className="kpi-label">{t.jobScore}</div>
          <div className="kpi-value">{jobScore}/{jobTotal}</div>
        </div>
      </div>

      <div className="card">
        <p className="result-msg">{ok ? t.validatedMsg : t.refusedMsg}</p>
        {!ok && eliminatoryFailures.length > 0 && (
          <p className="eliminatory-msg">{t.eliminatoryMsg}</p>
        )}
        {!jobValidated && (
          <p className="eliminatory-msg">
            {t.jobFailedMsg
              .replace("{score}", String(jobScore))
              .replace("{threshold}", String(jobThreshold))
              .replace("{total}", String(jobTotal))}
          </p>
        )}
        <div className="candidate-info">
          <small>{t.candidate}</small>
          <strong>{lastName.toUpperCase()} {firstName}</strong>
          <div className="candidate-job">{metier?.labels[lang] || metier?.labels.fr}</div>
          <div className="candidate-date">{fmtDate(endTime || startTime)}</div>
        </div>
        <div className={`send-status send-${sendStatus}`} aria-live="polite">
          {sendStatus === "ok" && <>✓ {t.sentOk}</>}
          {sendStatus === "err" && <>⚠ {t.sentErr}</>}
          {sendStatus === "sending" && <>⏳ {t.sending}</>}
        </div>
      </div>

      <div className="result-actions">
        <button className="btn btn-accent" onClick={onPrint}><span>⎙ {t.print}</span></button>
        <button className="btn btn-ghost" onClick={onDetail}><span>{t.seeDetail} →</span></button>
      </div>
    </div>
  );
}

function DetailScreen({ t, lang, metier, results, firstName, lastName, startTime, signatureData, onBack, onPrint }) {
  const { details, score, jobScore, jobTotal } = results;
  return (
    <div className="screen screen-detail">
      <div className="back-row no-print">
        <button className="back-btn" onClick={onBack}>← {t.hideDetail}</button>
        <span className="back-score">{score}/{details.length}</span>
      </div>
      <div className="card">
        <h2 className="h2">{t.detail}</h2>
        <div className="candidate-info" style={{marginBottom: 16}}>
          <small>{t.candidate} · {t.date}</small>
          <strong>{lastName.toUpperCase()} {firstName}</strong>
          <div className="candidate-job">
            {metier?.labels[lang] || metier?.labels.fr} · {t.jobScore} {jobScore}/{jobTotal}
          </div>
          <div style={{fontSize: 12, color: "var(--text-muted)", marginTop: 2}}>
            {fmtDate(startTime)}
          </div>
        </div>
        <div className="details-list">
          {details.map(({ q, given, isRight }, i) => (
            <div key={q.id} className={`detail-row ${isRight ? "right" : "wrong"}`}>
              <div className="detail-head">
                <span className="detail-num">#{String(i + 1).padStart(2, "0")}</span>
                <span className={`detail-badge ${isRight ? "ok" : "ko"}`}>
                  {isRight ? "✓ " + t.right : "✕ " + t.wrong}
                </span>
              </div>
              <div className="detail-q">{q[lang].question}</div>
              <div className="detail-ans">
                <span className="detail-ans-lbl">{t.yourAnswer}</span>
                <span className="detail-ans-val">
                  {given.length ? given.map(x => q[lang].options[x]).join(" · ") : <em>{t.noAnswer}</em>}
                </span>
              </div>
              {!isRight && (
                <>
                  <div className="detail-ans correct">
                    <span className="detail-ans-lbl">{t.correctAnswer}</span>
                    <span className="detail-ans-val">{q.correct.map(x => q[lang].options[x]).join(" · ")}</span>
                  </div>
                  {(q.explanation?.[lang] || q[lang].explanation) && (
                    <div className="detail-explain">
                      <strong>{t.why}</strong> {q.explanation?.[lang] || q[lang].explanation}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
        {signatureData && (
          <div className="sig-recap">
            <div className="sig-recap-lbl">Signature</div>
            <img src={signatureData} alt="signature" />
          </div>
        )}
        <button className="btn btn-accent no-print" onClick={onPrint} style={{marginTop: 20}}>⎙ {t.print}</button>
      </div>
    </div>
  );
}

function AdminModal({ t, onClose, onNewTest }) {
  const [step, setStep] = useState("pin");  // pin | config
  const [pinInput, setPinInput] = useState("");
  const [err, setErr] = useState("");
  const cfg = window.APP_CONFIG.load();
  const [newPin, setNewPin] = useState(cfg.pin);
  const [savedMsg, setSavedMsg] = useState("");
  const [testMsg, setTestMsg] = useState("");

  function tryEnter() {
    const cur = window.APP_CONFIG.load();
    if (pinInput === cur.pin) { setStep("config"); setErr(""); }
    else setErr(t.adminPinWrong);
  }
  function save() {
    const clean = newPin.replace(/\D/g, "").slice(0, 8);
    const finalPin = clean.length >= 4 ? clean : cfg.pin;
    window.APP_CONFIG.save({ pin: finalPin });
    setSavedMsg(t.adminSaved);
    setTimeout(() => setSavedMsg(""), 2500);
  }
  async function testConn() {
    setTestMsg("…");
    try {
      await window.sendResults({ __ping: true, at: new Date().toISOString() });
      setTestMsg(t.adminTestOk);
    } catch (e) {
      setTestMsg(t.adminTestKo);
    }
    setTimeout(() => setTestMsg(""), 3000);
  }

  return (
    <div className="modal-back" onClick={onClose}>
      <div className="modal modal-admin" onClick={e => e.stopPropagation()}>
        <h3>{t.adminTitle}</h3>
        {step === "pin" && (
          <>
            <div className="field" style={{marginTop: 14}}>
              <label className="label">{t.adminPinLabel}</label>
              <input className="input" type="password" inputMode="numeric"
                value={pinInput} onChange={e => setPinInput(e.target.value)}
                placeholder={t.adminPinPh} autoFocus
                onKeyDown={e => e.key === "Enter" && tryEnter()} />
              {err && <div className="err-msg">{err}</div>}
            </div>
            <div className="btn-row">
              <button className="btn btn-ghost" onClick={onClose}>{t.adminClose}</button>
              <button className="btn btn-primary" onClick={tryEnter}>{t.adminEnter}</button>
            </div>
          </>
        )}
        {step === "config" && (
          <>
            <div className="field" style={{marginTop: 14, textAlign: "left"}}>
              <label className="label">{t.adminPin}</label>
              <input className="input" type="text" inputMode="numeric"
                value={newPin} onChange={e => setNewPin(e.target.value)} maxLength={8} />
              <div className="field-help">{t.adminPinHelp}</div>
            </div>
            {savedMsg && <div className="ok-msg">{savedMsg}</div>}
            {testMsg && <div className={testMsg === t.adminTestKo ? "err-msg" : "ok-msg"}>{testMsg}</div>}
            <div className="btn-row">
              <button className="btn btn-ghost" onClick={testConn}>⚡ {t.adminTest}</button>
              <button className="btn btn-primary" onClick={save}>{t.adminSave}</button>
            </div>
            <button className="btn btn-accent" style={{marginTop: 10}} onClick={onNewTest}>↻ {t.adminNewTest}</button>
            <button className="btn btn-ghost" style={{marginTop: 8}} onClick={onClose}>{t.adminClose}</button>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
