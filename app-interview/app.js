(function () {
  const LICENSE_API = "https://license.dexxus.ch";
  const STORAGE_KEY = "jio_mobile_state_v1";

  const QUICK_TOPICS = {
    de: [
      { id: "vorstellung", label: "Vorstellung", step: 2, q: "Erzählen Sie kurz über sich.", bullets: ["Kurz meinen Werdegang und meine wichtigsten Stationen nennen", "Konkreten Nutzen für genau diese Stelle hervorheben", "Klar zeigen, warum mich Team und Aufgabe motivieren"] },
      { id: "staerken", label: "Stärken", step: 3, q: "Was sind Ihre grössten Stärken?", bullets: ["Zuverlässig, strukturiert und schnell eingearbeitet", "Bleibe bei Zeitdruck ruhig und lösungsorientiert", "Starkes konkretes Beispiel aus dem Arbeitsalltag nennen"] },
      { id: "schwaechen", label: "Schwächen", step: 4, q: "Was ist Ihre grösste Schwäche?", bullets: ["Manchmal sehr genau mit hohem Qualitätsanspruch", "Setze klare Prioritäten und Zeitfenster für Tempo + Qualität", "Hole aktiv kurzes Feedback für kontinuierliche Verbesserung"] },
      { id: "ziele", label: "10 Jahre?", step: 5, q: "Wo sehen Sie sich in 5–10 Jahren?", bullets: ["Zuerst hier im Alltag voll überzeugen und Verantwortung übernehmen", "Fachlich gezielt weiterentwickeln und Mehrwert liefern", "Langfristig als verlässliche Schlüsselperson im Team mitgestalten"] },
      { id: "lohn", label: "Lohn?", step: 6, q: "Was sind Ihre Lohnvorstellungen?", bullets: ["Orientierung am marktüblichen Rahmen für diese Verantwortung", "Faire Bandbreite statt starrer Einzelzahl nennen", "Gesamtpaket aus Aufgabe, Team und Perspektive betonen"] },
      { id: "firma", label: "Über Firma?", step: 1, q: "Was wissen Sie über unsere Firma?", bullets: ["Kernprodukte / Dienstleistungen und Kundenfokus kurz nennen", "Aktuelle Stärke oder Ausrichtung der Firma hervorheben", "Direkte Brücke zu meiner eigenen Erfahrung schlagen"] },
      { id: "fragen", label: "Meine Fragen?", step: 7, q: "Haben Sie noch Fragen an uns?", bullets: ["Wie sieht eine erfolgreiche Einarbeitung in den ersten 90 Tagen aus?", "Welches ist die wichtigste Priorität für das Team in den nächsten Monaten?", "Wie laufen die nächsten Schritte im Bewerbungsprozess ab?"] }
    ],
    en: [
      { id: "vorstellung", label: "Intro", step: 2, q: "Tell me about yourself.", bullets: ["Summarize key background and relevant experience in 60 seconds", "Connect strengths directly to this role", "Share why this team and mission excite you"] },
      { id: "staerken", label: "Strengths", step: 3, q: "What are your greatest strengths?", bullets: ["Reliable, structured, and fast to ramp up", "Calm and solution-focused under pressure", "Back it up with one concrete result"] },
      { id: "schwaechen", label: "Weakness", step: 4, q: "What is your biggest weakness?", bullets: ["High attention to detail that can take extra time", "Use clear priorities and time-boxing to balance speed and quality", "Actively ask for concise feedback"] },
      { id: "ziele", label: "5-10 Years?", step: 5, q: "Where do you see yourself in 5-10 years?", bullets: ["Deliver strong results quickly and earn trust", "Grow skills and take on broader responsibility", "Become a dependable key contributor on the team"] },
      { id: "lohn", label: "Salary?", step: 6, q: "What are your salary expectations?", bullets: ["Aligned with market range for this scope and role", "Give a fair range rather than one rigid number", "Focus on overall fit, team, and long-term growth"] },
      { id: "firma", label: "Company?", step: 1, q: "What do you know about our company?", bullets: ["Highlight core product/service and customer value", "Mention one strength that stands out", "Link it directly to your experience"] },
      { id: "fragen", label: "My Questions?", step: 7, q: "Do you have any questions for us?", bullets: ["What does success look like in the first 90 days?", "What is the team's top priority this quarter?", "What are the next steps in the process?"] }
    ]
  };

  let state = {
    lang: "de",
    unlocked: false,
    licenseKey: "",
    licenseToken: "",
    deviceId: "",
    splitCompact: false,
    aiProvider: "local",
    apiKey: "",
    cvText: "",
    myQuestions: "",
    wegAnswers: {}
  };

  let recognition = null;
  let listening = false;
  let deferredPrompt = null;

  function detectLang() {
    const raw = (navigator.language || "de").slice(0, 2).toLowerCase();
    return window.JIO_I18N && window.JIO_I18N[raw] ? raw : "de";
  }

  function T() {
    return (window.JIO_I18N && window.JIO_I18N[state.lang]) || window.JIO_I18N.de;
  }

  function topics() {
    return QUICK_TOPICS[state.lang] || QUICK_TOPICS.en;
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) Object.assign(state, JSON.parse(raw));
      else state.lang = detectLang();
    } catch (_) {
      state.lang = detectLang();
    }
    if (!state.deviceId) {
      state.deviceId = (crypto && crypto.randomUUID)
        ? "mob-" + crypto.randomUUID()
        : "mob-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
      saveState();
    }
  }

  function showAnswer(label, bullets, heard) {
    document.getElementById("ans-label").textContent = label;
    if (heard) document.getElementById("heard-box").textContent = heard;
    const ul = document.getElementById("ans-list");
    ul.innerHTML = "";
    bullets.forEach((b) => {
      const li = document.createElement("li");
      li.textContent = b;
      ul.appendChild(li);
    });
  }

  function linesToBullets(text) {
    return String(text || "")
      .split(/\r?\n|(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 3)
      .slice(0, 4);
  }

  function buildLocalAnswer(question) {
    const q = String(question || "").toLowerCase();
    const list = topics();
    const keywords = [
      { id: "ziele", rx: /10\s*jahr|5\s*jahr|zukunft|ziel|future|years|objectif|futur|años|anni/ },
      { id: "lohn", rx: /lohn|gehalt|salary|vergütung|salaire|stipendio|salario/ },
      { id: "schwaechen", rx: /schwäch|weakness|faiblesse|debolezza|debilidad/ },
      { id: "staerken", rx: /stärk|strength|force|punto di forza|fortaleza/ },
      { id: "firma", rx: /firma|unternehmen|company|entreprise|azienda|empresa/ },
      { id: "fragen", rx: /fragen|question|domand|pregunta/ },
      { id: "vorstellung", rx: /über sich|vorstell|about yourself|présent|parlami di te|háblame/ }
    ];

    let match = list[0];
    for (const kw of keywords) {
      if (kw.rx.test(q)) {
        match = list.find((it) => it.id === kw.id) || match;
        break;
      }
    }

    if (state.unlocked) {
      const customStep = state.wegAnswers && state.wegAnswers[match.step];
      if (customStep && customStep.trim().length > 5) {
        return { label: "DEIN WEGWEISER · " + match.label.toUpperCase(), bullets: linesToBullets(customStep) };
      }
      if (match.id === "fragen" && state.myQuestions.trim().length > 5) {
        return { label: "MEINE FRAGEN AN DIE FIRMA", bullets: linesToBullets(state.myQuestions) };
      }
      if (state.cvText.trim().length > 20) {
        const words = q.split(/\W+/).filter((w) => w.length > 3);
        const cvLines = state.cvText.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.length > 8);
        const hits = cvLines.filter((l) => words.some((w) => l.toLowerCase().includes(w))).slice(0, 3);
        if (hits.length) {
          return { label: "AUS DEINEM LEBENSLAUF (LOKAL)", bullets: hits };
        }
      }
    }
    return { label: "SOFORT-ANTWORT · " + match.label.toUpperCase(), bullets: match.bullets };
  }

  async function askAI(question) {
    const local = buildLocalAnswer(question);
    showAnswer(local.label, local.bullets, "«" + question + "»");
    if (!state.unlocked || state.aiProvider === "local" || !state.apiKey.trim()) return;

    const prompt = "Du bist ein ruhiger Interview-Coach. Gib genau 3 sehr kurze, sprechbare Stichpunkte als Antwort auf diese Interview-Frage.\n" +
      "Frage: " + question + "\n" +
      (state.cvText ? "Lebenslauf des Bewerbers:\n" + state.cvText.slice(0, 2000) : "");

    try {
      document.getElementById("live-source-tag").textContent = "KI denkt…";
      if (state.aiProvider === "openai") {
        const r = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": "Bearer " + state.apiKey.trim() },
          body: JSON.stringify({ model: "gpt-4o-mini", messages: [{ role: "user", content: prompt }], max_tokens: 220 })
        });
        const d = await r.json();
        const txt = d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content;
        if (txt) showAnswer("CHATGPT · LIVE-ANTWORT", linesToBullets(txt), "«" + question + "»");
      } else if (state.aiProvider === "gemini") {
        const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" + encodeURIComponent(state.apiKey.trim());
        const r = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        });
        const d = await r.json();
        const txt = d.candidates && d.candidates[0] && d.candidates[0].content && d.candidates[0].content.parts && d.candidates[0].content.parts[0] && d.candidates[0].content.parts[0].text;
        if (txt) showAnswer("GEMINI · LIVE-ANTWORT", linesToBullets(txt), "«" + question + "»");
      }
    } catch (_) {
      // Keep instant local answer on network/API error
    } finally {
      document.getElementById("live-source-tag").textContent = state.aiProvider === "local" ? "Lokal" : state.aiProvider.toUpperCase();
    }
  }

  function toggleMic() {
    if (!state.unlocked) {
      openPayModal();
      return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      document.getElementById("heard-box").textContent = "Spracherkennung in diesem Browser nicht verfügbar – nutze die Schnell-Buttons oder das Eingabefeld.";
      return;
    }
    if (listening && recognition) {
      listening = false;
      recognition.stop();
      renderMicBtn();
      return;
    }
    recognition = new SR();
    recognition.lang = T().speechLang || "de-CH";
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.onresult = (ev) => {
      let transcript = "";
      let isFinal = false;
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        transcript += ev.results[i][0].transcript;
        if (ev.results[i].isFinal) isFinal = true;
      }
      if (transcript.trim()) {
        document.getElementById("heard-box").textContent = "«" + transcript.trim() + "»";
        if (isFinal) askAI(transcript.trim());
      }
    };
    recognition.onerror = () => { listening = false; renderMicBtn(); };
    recognition.onend = () => { if (listening) { try { recognition.start(); } catch (_) { listening = false; renderMicBtn(); } } };
    listening = true;
    recognition.start();
    renderMicBtn();
  }

  function renderMicBtn() {
    const btn = document.getElementById("btn-mic");
    const t = T();
    btn.classList.toggle("recording", listening);
    btn.textContent = listening ? t.micStop : t.micStart;
  }

  function renderChips() {
    const box = document.getElementById("quick-chips");
    box.innerHTML = "";
    topics().forEach((item, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip" + (idx === 3 ? " active" : "");
      b.textContent = item.label;
      b.addEventListener("click", () => {
        box.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
        b.classList.add("active");
        const ans = buildLocalAnswer(item.q);
        showAnswer(ans.label, ans.bullets, "«" + item.q + "»");
      });
      box.appendChild(b);
    });
  }

  function renderWeg() {
    const t = T();
    document.getElementById("weg-title").textContent = t.wegTitle;
    document.getElementById("weg-sub").textContent = t.wegSub;
    const list = document.getElementById("weg-list");
    list.innerHTML = "";
    t.wegSteps.forEach((step, idx) => {
      const wrap = document.createElement("div");
      wrap.className = "weg-item";
      const head = document.createElement("div");
      head.className = "weg-head";
      head.textContent = step;
      wrap.appendChild(head);
      if (state.unlocked) {
        const ta = document.createElement("textarea");
        ta.className = "textarea";
        ta.style.minHeight = "64px";
        ta.value = (state.wegAnswers && state.wegAnswers[idx]) || "";
        ta.placeholder = "Eigene Stichpunkte für diesen Schritt…";
        ta.addEventListener("input", () => {
          state.wegAnswers[idx] = ta.value;
          saveState();
        });
        wrap.appendChild(ta);
      } else {
        const note = document.createElement("div");
        note.className = "locked-note";
        note.textContent = "Vorschau-Modus – Eingabe nach Aktivierung freigeschaltet.";
        wrap.appendChild(note);
      }
      list.appendChild(wrap);
    });
  }

  function renderAll() {
    const t = T();
    document.getElementById("lang-sel").value = state.lang;
    document.body.classList.toggle("split-compact", Boolean(state.splitCompact));
    document.getElementById("btn-split").classList.toggle("active", Boolean(state.splitCompact));

    const pill = document.getElementById("status-pill");
    pill.textContent = state.unlocked ? t.modeActive : t.modePreview;
    pill.classList.toggle("active", state.unlocked);
    document.getElementById("btn-open-pay").textContent = state.unlocked ? "Lizenz" : "Aktivieren";
    document.getElementById("btn-deactivate-key").style.display = state.unlocked ? "inline-flex" : "none";

    document.getElementById("ai-provider").value = state.aiProvider;
    document.getElementById("ai-key").value = state.apiKey;
    document.getElementById("live-source-tag").textContent = state.aiProvider === "local" ? "Lokal" : state.aiProvider.toUpperCase();

    document.getElementById("cv-text").value = state.cvText;
    document.getElementById("cv-text").disabled = !state.unlocked;
    document.getElementById("cv-file").disabled = !state.unlocked;
    document.getElementById("my-questions").value = state.myQuestions;
    document.getElementById("my-questions").disabled = !state.unlocked;

    renderMicBtn();
    renderChips();
    renderWeg();

    const def = topics()[3] || topics()[0];
    const ans = buildLocalAnswer(def.q);
    showAnswer(ans.label, ans.bullets, "«" + def.q + "»");
  }

  async function verifyLicenseOnline() {
    if (!state.unlocked || !state.licenseKey) return;
    try {
      const res = await fetch(LICENSE_API + "/api/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ licenseKey: state.licenseKey, deviceId: state.deviceId })
      });
      if (res.status === 403 || res.status === 404) {
        const d = await res.json().catch(() => ({}));
        if (d.error === "REVOKED" || d.error === "DEVICE_NOT_BOUND" || d.error === "INVALID_KEY") {
          state.unlocked = false;
          state.licenseToken = "";
          saveState();
          renderAll();
        }
      }
    } catch (_) {}
  }

  async function activateLicense() {
    const input = document.getElementById("key-input");
    const err = document.getElementById("key-err");
    const key = String(input.value || "").trim().toUpperCase();
    err.textContent = "";
    if (!/^JIO-[A-Z]{2}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(key)) {
      err.textContent = T().keyInvalid;
      return;
    }
    try {
      const res = await fetch(LICENSE_API + "/api/activate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          licenseKey: key,
          deviceId: state.deviceId,
          deviceType: "mobile",
          appVersion: "1.0.1-pwa",
          lang: state.lang
        })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        state.unlocked = true;
        state.licenseKey = key;
        state.licenseToken = data.token || "";
        saveState();
        closePayModal();
        renderAll();
      } else if (data.error === "DEVICE_LIMIT_REACHED") {
        err.textContent = "Mobile-Platz bereits belegt (max. 1 PC + 1 Mobile). Bitte altes Gerät zuerst abmelden.";
      } else if (data.error === "REVOKED") {
        err.textContent = "Dieser Lizenzschlüssel wurde gesperrt.";
      } else {
        err.textContent = "Lizenzschlüssel nicht gefunden oder ungültig.";
      }
    } catch (_) {
      err.textContent = "Lizenz-Server momentan nicht erreichbar – bitte Internetverbindung prüfen.";
    }
  }

  async function deactivateLicense() {
    if (!state.licenseKey) return;
    try {
      await fetch(LICENSE_API + "/api/deactivate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ licenseKey: state.licenseKey, deviceId: state.deviceId })
      });
    } catch (_) {}
    state.unlocked = false;
    state.licenseToken = "";
    saveState();
    closePayModal();
    renderAll();
  }

  function openPayModal() {
    document.getElementById("key-input").value = state.licenseKey || "";
    document.getElementById("key-err").textContent = "";
    document.getElementById("pay-modal").classList.add("open");
  }
  function closePayModal() { document.getElementById("pay-modal").classList.remove("open"); }

  function showView(id) {
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const el = document.getElementById("view-" + id);
    if (el) el.classList.add("active");
    document.querySelectorAll(".bnav-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === id));
  }

  function initPWAInstall() {
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone;
    if (isStandalone) return;
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    const banner = document.getElementById("install-banner");
    const btn = document.getElementById("btn-install");
    const txt = document.getElementById("install-text");

    if (isIOS) {
      txt.textContent = "iPhone: Unten auf «Teilen» tippen → «Zum Home-Bildschirm».";
      btn.style.display = "none";
      banner.classList.add("show");
    }

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      txt.textContent = "Als Mobile-App auf den Homescreen installieren.";
      btn.style.display = "inline-flex";
      banner.classList.add("show");
    });

    btn.addEventListener("click", async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      banner.classList.remove("show");
    });
  }

  function bindEvents() {
    document.getElementById("lang-sel").addEventListener("change", (e) => {
      state.lang = e.target.value;
      saveState();
      renderAll();
    });

    document.getElementById("btn-split").addEventListener("click", () => {
      state.splitCompact = !state.splitCompact;
      saveState();
      renderAll();
    });

    document.querySelectorAll(".bnav-btn").forEach((btn) => {
      btn.addEventListener("click", () => showView(btn.dataset.view));
    });

    document.getElementById("btn-mic").addEventListener("click", toggleMic);
    document.getElementById("btn-clear-live").addEventListener("click", () => {
      document.getElementById("ask-input").value = "";
      document.getElementById("heard-box").textContent = "Bereit – Frage antippen oder Mikrofon starten.";
    });

    document.getElementById("btn-ask").addEventListener("click", () => {
      const q = document.getElementById("ask-input").value.trim();
      if (q) askAI(q);
    });
    document.getElementById("ask-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const q = e.target.value.trim();
        if (q) askAI(q);
      }
    });

    document.getElementById("ai-provider").addEventListener("change", (e) => {
      state.aiProvider = e.target.value;
      saveState();
      renderAll();
    });
    document.getElementById("ai-key").addEventListener("input", (e) => {
      state.apiKey = e.target.value;
      saveState();
    });

    document.getElementById("cv-file").addEventListener("change", (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        state.cvText = String(reader.result || "");
        document.getElementById("cv-text").value = state.cvText;
        saveState();
        document.getElementById("cv-saved").textContent = "Lokal geladen & gespeichert";
      };
      reader.readAsText(f);
    });

    document.getElementById("btn-save-cv").addEventListener("click", () => {
      if (!state.unlocked) return openPayModal();
      state.cvText = document.getElementById("cv-text").value;
      saveState();
      document.getElementById("cv-saved").textContent = T().saveBtn;
    });

    document.getElementById("btn-save-q").addEventListener("click", () => {
      if (!state.unlocked) return openPayModal();
      state.myQuestions = document.getElementById("my-questions").value;
      saveState();
      document.getElementById("q-saved").textContent = T().saveBtn;
    });

    document.getElementById("btn-open-pay").addEventListener("click", openPayModal);
    document.getElementById("btn-close-pay").addEventListener("click", closePayModal);
    document.getElementById("btn-activate-key").addEventListener("click", activateLicense);
    document.getElementById("btn-deactivate-key").addEventListener("click", deactivateLicense);

    document.getElementById("btn-guide").addEventListener("click", () => document.getElementById("guide-modal").classList.add("open"));
    document.getElementById("btn-close-guide").addEventListener("click", () => document.getElementById("guide-modal").classList.remove("open"));
  }

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  loadState();
  bindEvents();
  initPWAInstall();
  renderAll();
  verifyLicenseOnline();
})();
