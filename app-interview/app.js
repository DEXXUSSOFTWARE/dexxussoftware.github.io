(function () {
  const LICENSE_API = "https://license.dexxus.ch";
  const STORAGE_KEY = "jio_mobile_state_v1";
  const KEY_REGEX = /^JIO-[A-Z]{2}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;

  const LOCAL_ANSWERS = {
    de: {
      defaultQ: "«Wo sehen Sie sich in 10 Jahren?»",
      selfIntro: "• Kurz meinen bisherigen Werdegang und meine wichtigsten Stationen nennen.\n• Konkreten Nutzen und Stärken für genau diese Stelle hervorheben.\n• Klar zeigen, warum mich Aufgabe und Team motivieren.",
      intro: "• Zuerst hier im Alltag voll überzeugen und Verantwortung übernehmen.\n• Fachlich gezielt weiterentwickeln und messbaren Mehrwert liefern.\n• Langfristig als verlässliche Schlüsselperson im Team mitgestalten.",
      strengths: "• Zuverlässig, strukturiert und schnell in neue Abläufe eingearbeitet.\n• Ruhig, freundlich und lösungsorientiert – auch bei hohem Druck.\n• Konkretes Erfolgsbeispiel aus meinem bisherigen Alltag nennen.",
      weakness: "• Manchmal sehr genau mit hohem Qualitätsanspruch.\n• Setze mir klare Prioritäten und Zeitfenster für Tempo und Qualität.\n• Hole mir aktiv kurzes Feedback für kontinuierliche Verbesserung.",
      salary: "• Richte mich nach dem marktüblichen Rahmen für diese Verantwortung.\n• Nenne eine faire Bandbreite statt einer starren Einzelzahl.\n• Betone, dass Aufgabe, Team und langfristige Perspektive zählen.",
      company: "• Kernleistung und Kundenfokus der Firma kurz hervorheben.\n• Eine konkrete Stärke nennen, die mich überzeugt hat.\n• Direkte Brücke zu meiner eigenen Erfahrung schlagen.",
      questions: "• Wie sieht eine erfolgreiche Einarbeitung in den ersten 90 Tagen aus?\n• Welches ist aktuell die wichtigste Priorität im Team?\n• Wie laufen die nächsten Schritte im Bewerbungsprozess ab?"
    },
    en: {
      defaultQ: "«Where do you see yourself in 5–10 years?»",
      selfIntro: "• Summarize key background and relevant experience in 60 seconds.\n• Connect your strengths directly to this role.\n• Share why this team and mission excite you.",
      intro: "• Deliver strong results quickly and earn full trust in the role.\n• Deepen skills and take on broader responsibility step by step.\n• Grow into a dependable key contributor on the team.",
      strengths: "• Reliable, structured, and fast to ramp up on new processes.\n• Calm and solution-focused under pressure.\n• Back it up with one concrete result from previous work.",
      weakness: "• High attention to detail that can occasionally take extra time.\n• Use clear priorities and time-boxing to balance speed and quality.\n• Actively ask for brief feedback to stay efficient.",
      salary: "• Aligned with the market range for this role and scope.\n• Share a fair range rather than one rigid figure.\n• Emphasize team fit, impact, and long-term perspective.",
      company: "• Briefly mention the company's core product and customer value.\n• Highlight one concrete strength that stands out.\n• Connect it directly to your own experience.",
      questions: "• What does success look like in the first 90 days?\n• What is the team's top priority over the next quarter?\n• What are the next steps in the hiring process?"
    },
    fr: {
      defaultQ: "«Où vous voyez-vous dans 5 à 10 ans ?»",
      selfIntro: "• Résumer mon parcours et mes expériences clés en 60 secondes.\n• Relier directement mes points forts à ce poste.\n• Expliquer ce qui me motive dans cette équipe et cette mission.",
      intro: "• D'abord convaincre au quotidien et prendre des responsabilités.\n• Développer mes compétences et apporter une valeur concrète.\n• Devenir à long terme une personne clé et fiable dans l'équipe.",
      strengths: "• Fiable, organisé(e) et rapidement opérationnel(le).\n• Calme et orienté(e) solutions même sous pression.\n• Illustrer avec un exemple concret de mon parcours.",
      weakness: "• Très attentif(ve) aux détails avec une forte exigence de qualité.\n• Je fixe des priorités claires pour allier qualité et rapidité.\n• Je demande un retour rapide pour rester efficace.",
      salary: "• Aligné(e) sur la fourchette du marché pour ce poste.\n• Donner une fourchette juste plutôt qu'un chiffre rigide.\n• Souligner l'importance du poste, de l'équipe et des perspectives.",
      company: "• Résumer l'activité principale et la valeur client de l'entreprise.\n• Mettre en avant un point fort qui m'a convaincu(e).\n• Faire le lien direct avec mon expérience.",
      questions: "• À quoi ressemble une intégration réussie sur les 90 premiers jours ?\n• Quelle est la priorité principale de l'équipe actuellement ?\n• Quelles sont les prochaines étapes du processus ?"
    },
    it: {
      defaultQ: "«Dove si vede tra 5–10 anni?»",
      selfIntro: "• Riassumere il mio percorso e le esperienze chiave in 60 secondi.\n• Collegare i miei punti di forza direttamente a questo ruolo.\n• Spiegare perché questo team e questa posizione mi motivano.",
      intro: "• Prima convincere nel lavoro quotidiano e assumere responsabilità.\n• Crescere professionalmente portando valore concreto al team.\n• Diventare nel tempo un punto di riferimento affidabile.",
      strengths: "• Affidabile, organizzato/a e veloce nell'apprendere nuovi processi.\n• Calmo/a e orientato/a alle soluzioni anche sotto pressione.\n• Portare un esempio concreto dal proprio percorso.",
      weakness: "• A volte molto preciso/a con standard elevati di qualità.\n• Definisco priorità chiare per bilanciare qualità e rapidità.\n• Chiedo feedback brevi per migliorare continuamente.",
      salary: "• In linea con la fascia di mercato per questo ruolo.\n• Indicare una fascia equa invece di una cifra rigida.\n• Sottolineare il valore del ruolo, del team e delle prospettive.",
      company: "• Citare in breve l'attività principale e il valore per i clienti.\n• Evidenziare un punto di forza che mi ha colpito.\n• Collegarlo direttamente alla mia esperienza.",
      questions: "• Come si presenta un inserimento riuscito nei primi 90 giorni?\n• Qual è la priorità principale del team nei prossimi mesi?\n• Quali sono i prossimi passi della selezione?"
    },
    es: {
      defaultQ: "«¿Dónde se ve en 5–10 años?»",
      selfIntro: "• Resumir mi trayectoria y experiencia clave en 60 segundos.\n• Conectar mis fortalezas directamente con este puesto.\n• Explicar por qué me motivan este equipo y esta función.",
      intro: "• Primero convencer en el día a día y asumir responsabilidades.\n• Crecer profesionalmente y aportar valor medible.\n• Consolidarme a largo plazo como persona clave y fiable en el equipo.",
      strengths: "• Fiable, organizado/a y rápido/a para dominar nuevos procesos.\n• Tranquilo/a y orientado/a a soluciones incluso bajo presión.\n• Respaldarlo con un ejemplo concreto de experiencia previa.",
      weakness: "• A veces muy detallista por mi alto nivel de exigencia.\n• Marco prioridades claras para equilibrar calidad y ritmo.\n• Pido feedback breve para trabajar con mayor eficiencia.",
      salary: "• Alineado/a con la banda de mercado para esta responsabilidad.\n• Dar una horquilla justa en lugar de una cifra rígida.\n• Destacar el encaje con el equipo, el puesto y el crecimiento.",
      company: "• Resumir el servicio principal y el valor para el cliente.\n• Destacar una fortaleza concreta de la empresa.\n• Conectar directamente con mi experiencia.",
      questions: "• ¿Cómo sería una incorporación exitosa en los primeros 90 días?\n• ¿Cuál es la prioridad principal del equipo este trimestre?\n• ¿Cuáles son los próximos pasos del proceso?"
    }
  };

  const UI_TEXT = {
    de: {
      audioChip: "Audioanwendung", videoMode: "Videoanwendung", audioMode: "Audioanwendung",
      callType: "Gesprächsart", consentLbl: "Einwilligung für Text-Rapport (editierbar)",
      consentDef: "Sind Sie einverstanden, dass ich unser Gespräch als Text für meine persönliche Nachbereitung aufzeichne?",
      copyConsent: "Text für Chat kopieren", consentYes: "Gegenseite sagt JA · KI + Rapport starten",
      consentNo: "Abgelehnt / nur Live-KI (kein Rapport)", endCall: "Beenden",
      recOn: "● Rapport aktiv", recOff: "Nur Live-KI", btnLic: "Lizenz", btnAct: "Aktivieren",
      localTag: "Lokal", drawerLbl: "Meine Frage an die Firma", close: "Schliessen",
      askMyQ: "Diese Frage jetzt stellen (im Chat als «Du · Frage»)", openFragen: "Meine Fragen (an die Firma)",
      cvTitle: "Dokumente (100 % lokal)", uploadDoc: "Datei hochladen", shareSel: "Ausgewählte freigeben",
      freeText: "Freier Text für die KI", cvPh: "Lebenslauf, Erfahrungen oder Stelleninserat hier eingeben…",
      save: "Speichern", onlineAi: "Optionale Online-KI (eigener Key)",
      aiLocal: "Nur lokal (kein Datenversand)", aiOpenAi: "ChatGPT (eigener API-Key)", aiGemini: "Google Gemini (eigener API-Key)",
      aiKeyPh: "Optional eigener API-Key",
      aiSendCv: "Bei Online-KI kurzen Text-Auszug an meinen gewählten Anbieter (OpenAI / Google) senden. Ohne Häkchen bleibt alles zu 100 % lokal.",
      qTitle: "Meine Fragen an die Firma", qSub: "Erscheinen im Live-Gespräch über den Button «Fragen» mit ▲ / ▼.",
      qPh: "Neue Frage eintippen…", addQ: "Hinzufügen",
      rapTitle: "Text-Rapport", newCall: "Neues Gespräch", copyRap: "Rapport kopieren", dlRap: "Als TXT speichern",
      navStart: "Start", navLive: "Live", navCv: "Dateien", navQ: "Fragen", navRap: "Rapport",
      payTitle: "Vollversion freischalten", paySub: "Einmalkauf ohne Abo · gültig für 1 PC + 1 Mobile (Geräte-geschützt via license.dexxus.ch).",
      buyBtn: "Jetzt kaufen (TWINT / Karte / Apple Pay)", haveKey: "Lizenzschlüssel bereits erhalten?",
      actMob: "Mobile aktivieren", deactMob: "Dieses Mobile abmelden (Gerät wechseln)"
    },
    en: {
      audioChip: "Audio mode", videoMode: "Video app", audioMode: "Audio app",
      callType: "Interview type", consentLbl: "Consent for text report (editable)",
      consentDef: "Do you agree that I record our conversation as text for my personal review?",
      copyConsent: "Copy text for chat", consentYes: "Interviewer says YES · Start AI + Report",
      consentNo: "Declined / Live AI only (no report)", endCall: "End",
      recOn: "● Report active", recOff: "Live AI only", btnLic: "License", btnAct: "Activate",
      localTag: "Local", drawerLbl: "My question for the company", close: "Close",
      askMyQ: "Ask this question now (in chat as «You · Question»)", openFragen: "My Questions (for the company)",
      cvTitle: "Documents (100% local)", uploadDoc: "Upload file", shareSel: "Share selected",
      freeText: "Free text for AI", cvPh: "Paste CV, experience, or job description here…",
      save: "Save", onlineAi: "Optional online AI (own key)",
      aiLocal: "Local only (no data sent)", aiOpenAi: "ChatGPT (own API key)", aiGemini: "Google Gemini (own API key)",
      aiKeyPh: "Optional own API key",
      aiSendCv: "Send a short text excerpt to my chosen online AI provider (OpenAI / Google). Unchecked stays 100% local.",
      qTitle: "My Questions for the Company", qSub: "Shown during the live call via the «Questions» button with ▲ / ▼.",
      qPh: "Type a new question…", addQ: "Add",
      rapTitle: "Text Report", newCall: "New call", copyRap: "Copy report", dlRap: "Save as TXT",
      navStart: "Start", navLive: "Live", navCv: "Files", navQ: "Questions", navRap: "Report",
      payTitle: "Unlock Full Version", paySub: "One-time purchase, no subscription · valid for 1 PC + 1 Mobile (protected via license.dexxus.ch).",
      buyBtn: "Buy now (Card / Apple Pay / TWINT)", haveKey: "Already have a license key?",
      actMob: "Activate mobile", deactMob: "Deactivate this mobile (switch device)"
    },
    fr: {
      audioChip: "Mode audio", videoMode: "Application vidéo", audioMode: "Application audio",
      callType: "Type d'entretien", consentLbl: "Consentement pour le rapport texte (modifiable)",
      consentDef: "Acceptez-vous que j'enregistre notre entretien en texte pour mon suivi personnel ?",
      copyConsent: "Copier le texte pour le chat", consentYes: "Accord OUI · Lancer IA + Rapport",
      consentNo: "Refusé / IA en direct uniquement (sans rapport)", endCall: "Terminer",
      recOn: "● Rapport actif", recOff: "IA directe", btnLic: "Licence", btnAct: "Activer",
      localTag: "Local", drawerLbl: "Ma question à l'entreprise", close: "Fermer",
      askMyQ: "Poser cette question maintenant", openFragen: "Mes questions (à l'entreprise)",
      cvTitle: "Documents (100 % local)", uploadDoc: "Téléverser un fichier", shareSel: "Partager la sélection",
      freeText: "Texte libre pour l'IA", cvPh: "Collez votre CV, expérience ou offre d'emploi ici…",
      save: "Enregistrer", onlineAi: "IA en ligne optionnelle (propre clé)",
      aiLocal: "Local uniquement (aucun envoi)", aiOpenAi: "ChatGPT (propre clé API)", aiGemini: "Google Gemini (propre clé API)",
      aiKeyPh: "Clé API personnelle (optionnel)",
      aiSendCv: "Envoyer un court extrait à mon fournisseur IA choisi (OpenAI / Google). Sans coche, tout reste 100 % local.",
      qTitle: "Mes questions à l'entreprise", qSub: "Affichées en direct via le bouton «Questions» avec ▲ / ▼.",
      qPh: "Saisir une nouvelle question…", addQ: "Ajouter",
      rapTitle: "Rapport texte", newCall: "Nouvel appel", copyRap: "Copier le rapport", dlRap: "Enregistrer TXT",
      navStart: "Départ", navLive: "Direct", navCv: "Fichiers", navQ: "Questions", navRap: "Rapport",
      payTitle: "Débloquer la version complète", paySub: "Achat unique sans abonnement · valable pour 1 PC + 1 Mobile (via license.dexxus.ch).",
      buyBtn: "Acheter maintenant (TWINT / Carte / Apple Pay)", haveKey: "Vous avez déjà une clé de licence ?",
      actMob: "Activer le mobile", deactMob: "Désactiver ce mobile (changer d'appareil)"
    },
    it: {
      audioChip: "Modalità audio", videoMode: "App video", audioMode: "App audio",
      callType: "Tipo di colloquio", consentLbl: "Consenso per il rapporto testo (modificabile)",
      consentDef: "Acconsente che io registri il nostro colloquio come testo per il mio riepilogo personale?",
      copyConsent: "Copia testo per la chat", consentYes: "Accetta SÌ · Avvia IA + Rapporto",
      consentNo: "Rifiutato / solo IA live (nessun rapporto)", endCall: "Termina",
      recOn: "● Rapporto attivo", recOff: "Solo IA live", btnLic: "Licenza", btnAct: "Attiva",
      localTag: "Locale", drawerLbl: "La mia domanda per l'azienda", close: "Chiudi",
      askMyQ: "Poni questa domanda ora", openFragen: "Le mie domande (all'azienda)",
      cvTitle: "Documenti (100% locale)", uploadDoc: "Carica file", shareSel: "Condividi selezionati",
      freeText: "Testo libero per l'IA", cvPh: "Inserisci CV, esperienze o annuncio di lavoro…",
      save: "Salva", onlineAi: "IA online opzionale (chiave propria)",
      aiLocal: "Solo locale (nessun invio)", aiOpenAi: "ChatGPT (chiave API propria)", aiGemini: "Google Gemini (chiave API propria)",
      aiKeyPh: "Chiave API opzionale",
      aiSendCv: "Invia un breve estratto al provider IA scelto (OpenAI / Google). Senza spunta tutto resta 100% locale.",
      qTitle: "Le mie domande per l'azienda", qSub: "Visibili nel colloquio tramite il pulsante «Domande» con ▲ / ▼.",
      qPh: "Scrivi una nuova domanda…", addQ: "Aggiungi",
      rapTitle: "Rapporto testo", newCall: "Nuova chiamata", copyRap: "Copia rapporto", dlRap: "Salva TXT",
      navStart: "Avvio", navLive: "Live", navCv: "File", navQ: "Domande", navRap: "Rapporto",
      payTitle: "Sblocca versione completa", paySub: "Acquisto unico senza abbonamento · valido per 1 PC + 1 Mobile (via license.dexxus.ch).",
      buyBtn: "Acquista ora (TWINT / Carta / Apple Pay)", haveKey: "Hai già una chiave di licenza?",
      actMob: "Attiva mobile", deactMob: "Disattiva questo mobile (cambia dispositivo)"
    },
    es: {
      audioChip: "Modo audio", videoMode: "App de vídeo", audioMode: "App de audio",
      callType: "Tipo de entrevista", consentLbl: "Consentimiento para informe de texto (editable)",
      consentDef: "¿Está de acuerdo en que registre nuestra conversación en texto para mi repaso personal?",
      copyConsent: "Copiar texto para el chat", consentYes: "Acepta SÍ · Iniciar IA + Informe",
      consentNo: "Rechazado / solo IA en vivo (sin informe)", endCall: "Finalizar",
      recOn: "● Informe activo", recOff: "Solo IA", btnLic: "Licencia", btnAct: "Activar",
      localTag: "Local", drawerLbl: "Mi pregunta para la empresa", close: "Cerrar",
      askMyQ: "Hacer esta pregunta ahora", openFragen: "Mis preguntas (a la empresa)",
      cvTitle: "Documentos (100% local)", uploadDoc: "Subir archivo", shareSel: "Compartir seleccionados",
      freeText: "Texto libre para la IA", cvPh: "Pega tu CV, experiencia o descripción del puesto…",
      save: "Guardar", onlineAi: "IA online opcional (clave propia)",
      aiLocal: "Solo local (sin envío de datos)", aiOpenAi: "ChatGPT (clave API propia)", aiGemini: "Google Gemini (clave API propia)",
      aiKeyPh: "Clave API opcional",
      aiSendCv: "Enviar un breve extracto a mi proveedor de IA elegido (OpenAI / Google). Sin marcar permanece 100% local.",
      qTitle: "Mis preguntas para la empresa", qSub: "Aparecen en directo con el botón «Preguntas» y ▲ / ▼.",
      qPh: "Escribe una nueva pregunta…", addQ: "Añadir",
      rapTitle: "Informe de texto", newCall: "Nueva llamada", copyRap: "Copiar informe", dlRap: "Guardar TXT",
      navStart: "Inicio", navLive: "Vivo", navCv: "Archivos", navQ: "Preguntas", navRap: "Informe",
      payTitle: "Desbloquear versión completa", paySub: "Pago único sin suscripción · válido para 1 PC + 1 Móvil (vía license.dexxus.ch).",
      buyBtn: "Comprar ahora (Tarjeta / Apple Pay / TWINT)", haveKey: "¿Ya tienes una clave de licencia?",
      actMob: "Activar móvil", deactMob: "Desactivar este móvil (cambiar dispositivo)"
    }
  };
  function U() { return UI_TEXT[state.lang] || UI_TEXT.de; }

  let state = {
    lang: "de",
    unlocked: false,
    licenseKey: "",
    licenseToken: "",
    deviceId: "",
    audioOnly: false,
    recordingAllowed: false,
    aiProvider: "local",
    apiKey: "",
    allowAiCv: false,
    cvText: "",
    consentText: "Sind Sie einverstanden, dass ich unser Gespräch als Text für meine persönliche Nachbereitung aufzeichne?",
    docs: [],
    questions: [
      "Wie sieht eine erfolgreiche Einarbeitung in den ersten 90 Tagen aus?",
      "Welches ist aktuell die wichtigste Priorität für das Team?",
      "Wie laufen die nächsten Schritte im Bewerbungsprozess ab?"
    ],
    rapport: []
  };

  let recognition = null;
  let listening = false;
  let deferredPrompt = null;
  let qIdx = 0;
  let callSessionId = 0;
  let lastInterimTranscript = "";
  let awaitingPartnerAnswer = false;
  let lastAskedMyQuestion = "";
  let lastAskedAt = 0;
  const sessionFiles = new Map();

  function isEchoOfMyQuestion(transcript) {
    if (!lastAskedMyQuestion || (Date.now() - lastAskedAt) > 6000) return false;
    const tWords = String(transcript || "").toLowerCase().split(/\W+/).filter((w) => w.length > 2);
    const qWords = lastAskedMyQuestion.split(/\W+/).filter((w) => w.length > 2);
    if (!tWords.length || !qWords.length || tWords.length > qWords.length + 3) return false;
    const matches = tWords.filter((w) => qWords.includes(w)).length;
    return (matches / tWords.length) >= 0.85;
  }

  function detectLang() {
    const raw = (navigator.language || "de").slice(0, 2).toLowerCase();
    return LOCAL_ANSWERS[raw] ? raw : "de";
  }

  function T() {
    return (window.JIO_I18N && window.JIO_I18N[state.lang]) || window.JIO_I18N.de;
  }

  function L() {
    return LOCAL_ANSWERS[state.lang] || LOCAL_ANSWERS.de;
  }

  function hasValidLicenseProof() {
    return Boolean(state.unlocked && KEY_REGEX.test(String(state.licenseKey || "")) && String(state.licenseToken || "").includes("."));
  }

  function saveState() {
    try {
      const persisted = Object.assign({}, state, { recordingAllowed: false });
      delete persisted.apiKey;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch (_) {}
  }

  function loadState() {
    let hasSaved = false;
    let hasSavedQuestions = false;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Object.prototype.hasOwnProperty.call(parsed, "apiKey")) {
          delete parsed.apiKey;
          localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
        }
        hasSavedQuestions = Array.isArray(parsed && parsed.questions);
        Object.assign(state, parsed);
        hasSaved = Boolean(parsed && parsed.lang);
      } else {
        state.lang = detectLang();
      }
    } catch (_) {
      state.lang = detectLang();
    }
    // Consent is strictly per-call; never carry recording permission across reloads
    state.recordingAllowed = false;
    if (!hasSaved) {
      try {
        const urlLang = new URLSearchParams(window.location.search || "").get("lang");
        if (urlLang && LOCAL_ANSWERS[urlLang.toLowerCase()]) state.lang = urlLang.toLowerCase();
      } catch (_) {}
    }
    if (!Array.isArray(state.docs)) state.docs = [];
    // Deselect persisted docs whose in-memory File handles were lost across reload
    state.docs.forEach((d) => { d.selected = false; });
    if (!hasSavedQuestions) {
      state.questions = [
        "Wie sieht eine erfolgreiche Einarbeitung in den ersten 90 Tagen aus?",
        "Welches ist aktuell die wichtigste Priorität für das Team?",
        "Wie laufen die nächsten Schritte im Bewerbungsprozess ab?"
      ];
    }
    if (!Array.isArray(state.rapport)) state.rapport = [];
    if (!hasValidLicenseProof()) {
      state.unlocked = false;
      state.licenseToken = "";
    }
    if (!state.deviceId) {
      state.deviceId = (crypto && crypto.randomUUID)
        ? "mob-" + crypto.randomUUID()
        : "mob-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
      saveState();
    }
  }

  function stopMic() {
    listening = false;
    if (recognition) {
      try { recognition.onend = null; recognition.stop(); } catch (_) {}
      recognition = null;
    }
    renderMicBtn();
  }

  function timeStamp() {
    const d = new Date();
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yyyy = d.getFullYear();
    const hh = String(d.getHours()).padStart(2, "0");
    const mi = String(d.getMinutes()).padStart(2, "0");
    const ss = String(d.getSeconds()).padStart(2, "0");
    return dd + "." + mm + "." + yyyy + " " + hh + ":" + mi + ":" + ss;
  }

  function logTransmission(names, label) {
    if (!names || !names.length || !state.recordingAllowed) return;
    state.rapport.push("[" + timeStamp() + "] " + (label || "Übermittelt (Dokumente)") + ": " + names.join(", "));
    saveState();
  }

  function showDirectAnswer(question, answerText, recordToRapport, targetIndex, sessionId) {
    document.getElementById("heard-who").textContent = "Gegenseite · Frage";
    document.getElementById("heard-box").textContent = question;
    const ansBubble = document.getElementById("ans-bubble");
    ansBubble.className = "bubble bubble-me";
    document.getElementById("ans-who").textContent = "Du · KI-Antwort";
    document.getElementById("ans-text").textContent = answerText;
    if (typeof targetIndex === "number" && targetIndex >= 0 && sessionId === callSessionId && state.rapport[targetIndex]) {
      const ts = timeStamp();
      state.rapport[targetIndex] = "[" + ts + "] Du · KI-Antwort: " + answerText.replace(/\n/g, " ");
      saveState();
      return targetIndex;
    }
    if (recordToRapport && state.recordingAllowed && hasValidLicenseProof()) {
      const ts = timeStamp();
      state.rapport.push("[" + ts + "] Gegenseite · Frage: " + question);
      state.rapport.push("[" + ts + "] Du · KI-Antwort: " + answerText.replace(/\n/g, " "));
      saveState();
      return state.rapport.length - 1;
    }
    return -1;
  }

  function showPartnerAnswer(answerText) {
    document.getElementById("heard-who").textContent = "Gegenseite · Antwort";
    document.getElementById("heard-box").textContent = "«" + answerText + "»";
    if (state.recordingAllowed && hasValidLicenseProof()) {
      state.rapport.push("[" + timeStamp() + "] Gegenseite · Antwort: «" + answerText + "»");
      saveState();
    }
  }

  function combinedKnowledgeText() {
    const docText = state.docs.map((d) => d.text || "").join("\n");
    return (state.cvText + "\n" + docText).trim();
  }

  function buildLocalAnswer(question) {
    const q = String(question || "").toLowerCase();
    const loc = L();

    if (hasValidLicenseProof()) {
      if (/fragen|question|domand|pregunta/.test(q) && state.questions.length) {
        return state.questions.slice(0, 4).map((l) => "• " + l).join("\n");
      }
      const corpus = combinedKnowledgeText();
      if (corpus.length > 20) {
        const words = q.split(/\W+/).filter((w) => w.length > 3);
        const lines = corpus.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.length > 8);
        const hits = lines.filter((l) => words.some((w) => l.toLowerCase().includes(w))).slice(0, 3);
        if (hits.length) return hits.map((h) => "• " + h).join("\n");
      }
    }

    if (/lohn|gehalt|vergütung|salär|salary|compensation|pay|salaire|rémunération|stipendio|retribuzione|salario|remuneración/.test(q)) return loc.salary;
    if (/schwäch|weakness|faiblesse|debolezza|debilidad/.test(q)) return loc.weakness;
    if (/stärk|strength|force|punto di forza|fortaleza/.test(q)) return loc.strengths;
    if (/firma|unternehmen|company|entreprise|azienda|empresa/.test(q)) return loc.company;
    if (/fragen|question|domand|pregunta/.test(q)) return loc.questions;
    if (/über sich|vorstell|erzählen sie|about yourself|tell me about|présent|parlez-moi|parlami di te|háblame/.test(q)) return loc.selfIntro;
    return loc.intro;
  }

  async function askAI(question) {
    const reqSession = callSessionId;
    const localAns = buildLocalAnswer(question);
    const ansIdx = showDirectAnswer("«" + question + "»", localAns, true);
    if (!hasValidLicenseProof() || state.aiProvider === "local" || !state.apiKey.trim()) return;

    const corpus = combinedKnowledgeText();
    const cvSnippet = (state.allowAiCv && corpus) ? "\nKontext aus Dokumenten:\n" + corpus.slice(0, 1500) : "";
    const prompt = "Antworte in Sprache '" + state.lang + "' mit genau 3 sehr kurzen, sprechbaren Stichpunkten (mit •) auf diese Interview-Frage.\nFrage: " + question + cvSnippet;

    try {
      document.getElementById("live-source-tag").textContent = "KI…";
      if (state.aiProvider === "openai") {
        const r = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": "Bearer " + state.apiKey.trim() },
          body: JSON.stringify({ model: "gpt-4o-mini", messages: [{ role: "user", content: prompt }], max_tokens: 220 })
        });
        const d = await r.json();
        const txt = d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content;
        if (txt) showDirectAnswer("«" + question + "»", txt.trim(), false, ansIdx, reqSession);
      } else if (state.aiProvider === "gemini") {
        const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" + encodeURIComponent(state.apiKey.trim());
        const r = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        });
        const d = await r.json();
        const txt = d.candidates && d.candidates[0] && d.candidates[0].content && d.candidates[0].content.parts && d.candidates[0].content.parts[0] && d.candidates[0].content.parts[0].text;
        if (txt) showDirectAnswer("«" + question + "»", txt.trim(), false, ansIdx, reqSession);
      }
    } catch (_) {
      // Keep local answer
    } finally {
      document.getElementById("live-source-tag").textContent = state.aiProvider === "local" ? "Lokal" : state.aiProvider.toUpperCase();
    }
  }

  function toggleMic() {
    if (listening) { stopMic(); return; }
    if (!hasValidLicenseProof()) { openPayModal(); return; }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      document.getElementById("heard-box").textContent = "Spracherkennung in diesem Browser nicht verfügbar – bitte Chrome, Edge oder Safari nutzen.";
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
        if (awaitingPartnerAnswer && isEchoOfMyQuestion(transcript.trim())) return;
        lastInterimTranscript = isFinal ? "" : transcript.trim();
        document.getElementById("heard-box").textContent = "«" + transcript.trim() + "»";
        if (isFinal) {
          if (awaitingPartnerAnswer) {
            awaitingPartnerAnswer = false;
            lastAskedMyQuestion = "";
            showPartnerAnswer(transcript.trim());
          } else {
            askAI(transcript.trim());
          }
        }
      }
    };
    recognition.onerror = () => stopMic();
    recognition.onend = () => { if (listening && hasValidLicenseProof()) { try { recognition.start(); } catch (_) { stopMic(); } } };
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

  function renderDocs() {
    const box = document.getElementById("doc-list");
    const cnt = document.getElementById("doc-count");
    const shareAllBtn = document.getElementById("btn-share-selected");
    const activeCount = state.docs.filter((d) => Boolean(d.text && d.text.trim())).length;
    cnt.textContent = activeCount + " aktiv";
    box.innerHTML = "";
    if (!state.docs.length) {
      box.innerHTML = "<div style='font-size:12px;color:#64748b'>Noch keine Dateien hochgeladen.</div>";
      if (shareAllBtn) shareAllBtn.style.display = "none";
      return;
    }
    state.docs.forEach((d, i) => {
      const hasText = Boolean(d.text && d.text.trim());
      const row = document.createElement("div");
      row.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:8px;background:#f8fafc;padding:9px 11px;border-radius:12px";
      const chk = document.createElement("input");
      chk.type = "checkbox";
      chk.checked = Boolean(d.selected);
      chk.setAttribute("aria-label", d.name);
      chk.style.cssText = "width:18px;height:18px;accent-color:#ea580c;flex-shrink:0;cursor:pointer";
      chk.addEventListener("change", () => { d.selected = chk.checked; saveState(); updateShareSelectedBtn(); });
      const info = document.createElement("div");
      info.style.cssText = "min-width:0;flex:1";
      const nm = document.createElement("div");
      nm.style.cssText = "font-size:12.5px;font-weight:700;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis";
      nm.textContent = d.name;
      const meta = document.createElement("div");
      meta.style.cssText = "font-size:10.5px;color:#64748b";
      meta.innerHTML = d.size + " · " + (hasText
        ? "<span style='color:#15803d;font-weight:700'>Aktiv für KI</span>"
        : "<span style='color:#ea580c;font-weight:700'>Text bitte unten einfügen (nur TXT/MD/CSV direkt lesbar)</span>");
      info.appendChild(nm);
      info.appendChild(meta);
      const del = document.createElement("button");
      del.type = "button";
      del.textContent = "×";
      del.style.cssText = "border:none;background:#fee2e2;color:#b91c1c;border-radius:999px;width:26px;height:26px;font-weight:900;cursor:pointer;flex-shrink:0";
      del.addEventListener("click", () => { sessionFiles.delete(d.id || d.name); state.docs.splice(i, 1); saveState(); renderDocs(); });
      row.appendChild(chk);
      row.appendChild(info);
      row.appendChild(del);
      box.appendChild(row);
    });
    updateShareSelectedBtn();
  }

  function updateShareSelectedBtn() {
    const btn = document.getElementById("btn-share-selected");
    if (!btn) return;
    const selected = state.docs.filter((d) => d.selected);
    btn.style.display = state.docs.length ? "inline-flex" : "none";
    btn.disabled = selected.length === 0;
    btn.style.opacity = selected.length ? "1" : "0.5";
    btn.textContent = selected.length ? ("Ausgewählte freigeben (" + selected.length + ")") : "Dokumente per Haken auswählen";
  }

  async function shareSelectedDocuments() {
    const btn = document.getElementById("btn-share-selected");
    const selected = state.docs.filter((d) => d.selected);
    if (!selected.length) return;
    const files = selected.map((d) => sessionFiles.get(d.id || d.name)).filter(Boolean);
    if (files.length < selected.length) {
      btn.textContent = "Bitte Datei(en) nach Neustart neu hochladen";
      setTimeout(updateShareSelectedBtn, 2200);
      return;
    }
    try {
      const names = selected.map((d) => d.name);
      if (navigator.canShare && navigator.canShare({ files })) {
        await navigator.share({ title: "Bewerbungsunterlagen", files });
        logTransmission(names, "Übermittelt (Dokumente)");
        return;
      }
      files.forEach((file) => {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(file);
        a.download = file.name;
        a.click();
      });
      logTransmission(names, "Lokal gespeichert (Bereit zum Versand)");
      btn.textContent = "✓ " + files.length + " Datei(en) lokal gespeichert";
      setTimeout(updateShareSelectedBtn, 1800);
    } catch (_) {}
  }

  function renderQuestions() {
    const box = document.getElementById("q-list");
    box.innerHTML = "";
    state.questions.forEach((q, i) => {
      const row = document.createElement("div");
      row.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:8px;background:#f8fafc;padding:9px 11px;border-radius:12px;font-size:12.5px;font-weight:600";
      const span = document.createElement("span");
      span.textContent = (i + 1) + ". " + q;
      const del = document.createElement("button");
      del.type = "button";
      del.textContent = "×";
      del.style.cssText = "border:none;background:#fee2e2;color:#b91c1c;border-radius:999px;width:26px;height:26px;font-weight:900;cursor:pointer;flex-shrink:0";
      del.addEventListener("click", () => { state.questions.splice(i, 1); saveState(); renderQuestions(); renderDrawerQ(); });
      row.appendChild(span);
      row.appendChild(del);
      box.appendChild(row);
    });
    renderDrawerQ();
  }

  function renderDrawerQ() {
    const pos = document.getElementById("q-pos");
    const txt = document.getElementById("q-drawer-txt");
    if (!state.questions.length) {
      pos.textContent = "0 / 0";
      txt.textContent = "Noch keine Fragen hinterlegt (im Tab «Fragen» erfassen).";
      return;
    }
    qIdx = (qIdx + state.questions.length) % state.questions.length;
    pos.textContent = (qIdx + 1) + " / " + state.questions.length;
    txt.textContent = state.questions[qIdx];
  }

  function renderRapport() {
    const st = document.getElementById("rap-status");
    const body = document.getElementById("rap-body");
    body.innerHTML = "";
    if (state.rapport.length) {
      st.textContent = state.recordingAllowed
        ? "Text-Rapport (Aufzeichnung läuft)"
        : "Text-Rapport (Gespräch beendet · neue Einwilligung für nächstes Gespräch nötig)";
      state.rapport.forEach((line) => {
        const isPartner = line.includes("] Gegenseite") || line.includes("] Gesprächspartner:");
        const isMyQuestion = line.includes("] Du · Frage:");
        const isSystem = line.includes("] Übermittelt") || line.includes("] Lokal gespeichert") || line.includes("] Einwilligung");
        const div = document.createElement("div");
        div.className = "bubble " + (isSystem ? "bubble-partner" : (isPartner ? "bubble-partner" : (isMyQuestion ? "bubble-me-q" : "bubble-me")));
        div.style.fontSize = "12.5px";
        if (isSystem) {
          div.style.alignSelf = "stretch";
          div.style.maxWidth = "100%";
          div.style.background = "#e2e8f0";
        }
        const who = document.createElement("span");
        who.className = "bubble-who";
        const m = line.match(/^\[([^\]]+)\]\s*([^:]+):\s*([\s\S]*)$/);
        who.textContent = m ? (m[2] + " · " + m[1]) : (isPartner ? "Gegenseite" : "Du · KI-Antwort");
        const txt = document.createElement("div");
        txt.textContent = m ? m[3] : line;
        div.appendChild(who);
        div.appendChild(txt);
        body.appendChild(div);
      });
    } else if (state.recordingAllowed) {
      st.textContent = "Rapport aktiv – noch keine Dialog-Einträge.";
      body.textContent = "Sobald Fragen erkannt werden, erscheint hier der gesamte Dialog im Chat-Format.";
    } else {
      st.textContent = "Keine Aufzeichnung gespeichert (nur Live-KI aktiv).";
      body.textContent = "Die Gegenseite hat der Text-Aufzeichnung nicht zugestimmt oder es wurde kein Rapport gestartet.";
    }
  }

  function renderAll(syncInputs) {
    const t = T();
    const loc = L();
    const u = U();
    const active = hasValidLicenseProof();
    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    const setPh = (id, val) => { const el = document.getElementById(id); if (el) el.placeholder = val; };

    document.getElementById("lang-sel").value = state.lang;
    document.body.classList.toggle("audio-only", Boolean(state.audioOnly));
    document.getElementById("btn-audio-mode").classList.toggle("active", Boolean(state.audioOnly));
    setTxt("btn-audio-mode", u.audioChip);
    document.getElementById("mode-video").className = "btn btn-sm " + (state.audioOnly ? "btn-sec" : "btn-navy");
    document.getElementById("mode-audio").className = "btn btn-sm " + (state.audioOnly ? "btn-navy" : "btn-sec");
    setTxt("mode-video", u.videoMode);
    setTxt("mode-audio", u.audioMode);
    setTxt("lbl-call-type", u.callType);
    setTxt("lbl-consent", u.consentLbl);
    setTxt("btn-copy-consent", u.copyConsent);
    setTxt("btn-consent-yes", u.consentYes);
    setTxt("btn-consent-no", u.consentNo);
    setTxt("btn-end-call", u.endCall);
    setTxt("q-drawer-lbl", u.drawerLbl);
    setTxt("btn-close-drawer", u.close);
    setTxt("btn-ask-my-q", u.askMyQ);
    setTxt("btn-open-fragen", u.openFragen);
    setTxt("cv-title", u.cvTitle);
    setTxt("btn-upload-doc", u.uploadDoc);
    setTxt("lbl-free-text", u.freeText);
    setPh("cv-text", u.cvPh);
    setTxt("btn-save-cv", u.save);
    setTxt("lbl-online-ai", u.onlineAi);
    setTxt("opt-ai-local", u.aiLocal);
    setTxt("opt-ai-openai", u.aiOpenAi);
    setTxt("opt-ai-gemini", u.aiGemini);
    setPh("ai-key", u.aiKeyPh);
    setTxt("lbl-ai-send-cv", u.aiSendCv);
    setTxt("q-title", u.qTitle);
    setTxt("q-sub", u.qSub);
    setPh("new-q-input", u.qPh);
    setTxt("btn-add-q", u.addQ);
    setTxt("rap-title", u.rapTitle);
    setTxt("btn-new-call", u.newCall);
    setTxt("btn-copy-rap", u.copyRap);
    setTxt("btn-dl-rap", u.dlRap);
    setTxt("nav-start", u.navStart);
    setTxt("nav-live", u.navLive);
    setTxt("nav-cv", u.navCv);
    setTxt("nav-q", u.navQ);
    setTxt("nav-rap", u.navRap);
    setTxt("pay-title", u.payTitle);
    setTxt("pay-sub", u.paySub);
    setTxt("btn-buy-payrexx", u.buyBtn);
    setTxt("have-key-lbl", u.haveKey);
    setTxt("btn-activate-key", u.actMob);
    setTxt("btn-deactivate-key", u.deactMob);

    const pill = document.getElementById("status-pill");
    pill.textContent = active ? t.modeActive : t.modePreview;
    pill.classList.toggle("active", active);

    const rec = document.getElementById("rec-badge");
    rec.className = "rec-badge " + (state.recordingAllowed ? "on" : "off");
    rec.textContent = state.recordingAllowed ? u.recOn : u.recOff;

    document.getElementById("btn-open-pay").textContent = active ? u.btnLic : u.btnAct;
    const buyLink = document.getElementById("btn-buy-payrexx");
    if (buyLink) buyLink.href = "../job-interview-optimizer.html?lang=" + encodeURIComponent(state.lang) + "#checkout";
    document.getElementById("btn-deactivate-key").style.display = active ? "inline-flex" : "none";

    document.getElementById("ai-provider").value = state.aiProvider;
    document.getElementById("ai-key").value = state.apiKey;
    document.getElementById("ai-send-cv").checked = Boolean(state.allowAiCv);
    document.getElementById("live-source-tag").textContent = state.aiProvider === "local" ? u.localTag : state.aiProvider.toUpperCase();

    const defaultConsents = Object.values(UI_TEXT).map((x) => x.consentDef);
    if (defaultConsents.includes(state.consentText)) {
      state.consentText = u.consentDef;
      const ctEl = document.getElementById("consent-text");
      if (ctEl) ctEl.value = state.consentText;
    }

    if (syncInputs) {
      document.getElementById("cv-text").value = state.cvText;
      const ct = document.getElementById("consent-text");
      if (ct && typeof state.consentText === "string") ct.value = state.consentText;
    }
    document.getElementById("cv-text").disabled = !active;

    renderMicBtn();
    renderDocs();
    renderQuestions();
    renderRapport();
    showDirectAnswer(loc.defaultQ, loc.intro, false);
  }

  async function verifyLicenseOnline() {
    if (!hasValidLicenseProof()) return;
    try {
      const res = await fetch(LICENSE_API + "/api/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ licenseKey: state.licenseKey, deviceId: state.deviceId })
      });
      if (res.status === 403 || res.status === 404) {
        const d = await res.json().catch(() => ({}));
        if (d.error === "REVOKED" || d.error === "DEVICE_NOT_BOUND" || d.error === "INVALID_KEY") {
          stopMic();
          state.unlocked = false;
          state.licenseToken = "";
          saveState();
          renderAll(false);
        }
      }
    } catch (_) {}
  }

  async function activateLicense() {
    const input = document.getElementById("key-input");
    const err = document.getElementById("key-err");
    const key = String(input.value || "").trim().toUpperCase();
    err.textContent = "";
    if (!KEY_REGEX.test(key)) { err.textContent = T().keyInvalid; return; }
    try {
      const res = await fetch(LICENSE_API + "/api/activate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          licenseKey: key,
          deviceId: state.deviceId,
          deviceType: "mobile",
          appVersion: "1.0.2-pwa",
          lang: state.lang
        })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok && data.token) {
        state.unlocked = true;
        state.licenseKey = key;
        state.licenseToken = data.token;
        saveState();
        closePayModal();
        renderAll(false);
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
    const err = document.getElementById("key-err");
    err.textContent = "";
    if (!state.licenseKey) return;
    try {
      const res = await fetch(LICENSE_API + "/api/deactivate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ licenseKey: state.licenseKey, deviceId: state.deviceId })
      });
      if (!res.ok && res.status !== 404 && res.status !== 403) {
        err.textContent = "Abmeldung beim Lizenz-Server fehlgeschlagen – bitte erneut versuchen.";
        return;
      }
      stopMic();
      state.unlocked = false;
      state.licenseToken = "";
      saveState();
      closePayModal();
      renderAll(false);
    } catch (_) {
      err.textContent = "Lizenz-Server nicht erreichbar – Gerät bleibt angemeldet, bis die Abmeldung bestätigt wird.";
    }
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
    if (id === "rapport") renderRapport();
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
      try {
        const u = new URL(window.location.href);
        if (u.searchParams.has("lang")) { u.searchParams.set("lang", state.lang); history.replaceState(null, "", u.toString()); }
      } catch (_) {}
      renderAll(false);
    });

    document.getElementById("btn-audio-mode").addEventListener("click", () => {
      state.audioOnly = !state.audioOnly;
      saveState();
      renderAll(false);
    });
    document.getElementById("mode-video").addEventListener("click", () => { state.audioOnly = false; saveState(); renderAll(false); });
    document.getElementById("mode-audio").addEventListener("click", () => { state.audioOnly = true; saveState(); renderAll(false); });

    document.getElementById("consent-text").addEventListener("input", (e) => {
      state.consentText = e.target.value;
      saveState();
    });
    document.getElementById("btn-copy-consent").addEventListener("click", (e) => {
      const txt = (document.getElementById("consent-text").value || "").trim();
      if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
      e.target.textContent = "✓ Kopiert – in Chat einfügen";
    });
    document.getElementById("btn-consent-yes").addEventListener("click", () => {
      callSessionId += 1;
      awaitingPartnerAnswer = false;
      lastAskedMyQuestion = "";
      lastInterimTranscript = "";
      state.recordingAllowed = true;
      state.rapport = ["[" + timeStamp() + "] Einwilligung: Gegenseite hat Text-Aufzeichnung bestätigt."];
      saveState();
      renderAll(false);
      showView("live");
    });
    document.getElementById("btn-consent-no").addEventListener("click", () => {
      callSessionId += 1;
      awaitingPartnerAnswer = false;
      lastAskedMyQuestion = "";
      lastInterimTranscript = "";
      state.recordingAllowed = false;
      state.rapport = [];
      saveState();
      renderAll(false);
      showView("live");
    });

    document.querySelectorAll(".bnav-btn").forEach((btn) => {
      btn.addEventListener("click", () => showView(btn.dataset.view));
    });

    document.getElementById("btn-mic").addEventListener("click", toggleMic);
    document.getElementById("btn-end-call").addEventListener("click", () => {
      if (lastInterimTranscript) {
        const pending = lastInterimTranscript;
        lastInterimTranscript = "";
        if (awaitingPartnerAnswer) {
          showPartnerAnswer(pending);
        } else {
          askAI(pending);
        }
      }
      awaitingPartnerAnswer = false;
      lastAskedMyQuestion = "";
      stopMic();
      state.recordingAllowed = false;
      saveState();
      renderAll(false);
      showView("rapport");
    });
    document.getElementById("btn-new-call").addEventListener("click", () => {
      awaitingPartnerAnswer = false;
      lastAskedMyQuestion = "";
      lastInterimTranscript = "";
      state.recordingAllowed = false;
      saveState();
      renderAll(false);
      showView("start");
    });

    document.getElementById("btn-open-fragen").addEventListener("click", () => {
      document.getElementById("q-drawer").classList.toggle("open");
      renderDrawerQ();
    });
    document.getElementById("btn-close-drawer").addEventListener("click", () => {
      document.getElementById("q-drawer").classList.remove("open");
    });
    document.getElementById("btn-q-up").addEventListener("click", () => { qIdx -= 1; renderDrawerQ(); });
    document.getElementById("btn-q-down").addEventListener("click", () => { qIdx += 1; renderDrawerQ(); });
    document.getElementById("btn-ask-my-q").addEventListener("click", () => {
      if (!state.questions.length) return;
      const myQ = state.questions[qIdx];
      awaitingPartnerAnswer = true;
      lastAskedMyQuestion = String(myQ || "").toLowerCase();
      lastAskedAt = Date.now();
      const ansBubble = document.getElementById("ans-bubble");
      ansBubble.className = "bubble bubble-me-q";
      document.getElementById("ans-who").textContent = "Du · Frage an die Firma";
      document.getElementById("ans-text").textContent = "«" + myQ + "»";
      document.getElementById("heard-who").textContent = "Gegenseite · Antwort (wartet…)";
      document.getElementById("heard-box").textContent = "Hört Antwort der Gegenseite zu…";
      if (state.recordingAllowed && hasValidLicenseProof()) {
        state.rapport.push("[" + timeStamp() + "] Du · Frage: «" + myQ + "»");
        saveState();
      }
      document.getElementById("q-drawer").classList.remove("open");
    });

    document.getElementById("btn-share-selected").addEventListener("click", shareSelectedDocuments);
    document.getElementById("btn-upload-doc").addEventListener("click", () => {
      if (!hasValidLicenseProof()) return openPayModal();
      document.getElementById("cv-file").click();
    });
    document.getElementById("cv-file").addEventListener("change", (e) => {
      const files = Array.from(e.target.files || []);
      files.forEach((f) => {
        const kb = Math.max(1, Math.round(f.size / 1024)) + " KB";
        const id = "doc-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6);
        sessionFiles.set(id, f);
        // Only replace a stale reloaded entry of the same name that has lost its in-memory File handle
        state.docs = state.docs.filter((existing) => !(existing.name === f.name && !sessionFiles.has(existing.id || existing.name)));
        if (/\.(txt|md|csv)$/i.test(f.name)) {
          const reader = new FileReader();
          reader.onload = () => {
            state.docs.unshift({ id, name: f.name, size: kb, text: String(reader.result || "").slice(0, 6000), selected: true });
            saveState();
            renderDocs();
          };
          reader.readAsText(f);
        } else {
          state.docs.unshift({ id, name: f.name, size: kb, text: "", selected: true });
          saveState();
          renderDocs();
        }
      });
      e.target.value = "";
    });

    document.getElementById("cv-text").addEventListener("input", (e) => { state.cvText = e.target.value; saveState(); });
    document.getElementById("btn-save-cv").addEventListener("click", () => {
      if (!hasValidLicenseProof()) return openPayModal();
      state.cvText = document.getElementById("cv-text").value;
      saveState();
      document.getElementById("cv-saved").textContent = T().saveBtn;
    });

    document.getElementById("btn-add-q").addEventListener("click", () => {
      if (!hasValidLicenseProof()) return openPayModal();
      const inp = document.getElementById("new-q-input");
      const v = inp.value.trim();
      if (!v) return;
      state.questions.push(v);
      inp.value = "";
      saveState();
      renderQuestions();
    });

    document.getElementById("ai-provider").addEventListener("change", (e) => { state.aiProvider = e.target.value; saveState(); renderAll(false); });
    document.getElementById("ai-key").addEventListener("input", (e) => { state.apiKey = e.target.value; });
    document.getElementById("ai-send-cv").addEventListener("change", (e) => { state.allowAiCv = Boolean(e.target.checked); saveState(); });

    document.getElementById("btn-copy-rap").addEventListener("click", (e) => {
      const txt = state.rapport.length ? state.rapport.join("\n\n") : document.getElementById("rap-body").textContent;
      if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
      e.target.textContent = "✓ Kopiert";
    });
    document.getElementById("btn-dl-rap").addEventListener("click", () => {
      const txt = state.rapport.length ? state.rapport.join("\n\n") : document.getElementById("rap-body").textContent;
      const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "JOB_INTERVIEW_OPTIMIZER_Rapport.txt";
      a.click();
    });

    document.getElementById("btn-open-pay").addEventListener("click", openPayModal);
    document.getElementById("btn-close-pay").addEventListener("click", closePayModal);
    document.getElementById("btn-activate-key").addEventListener("click", activateLicense);
    document.getElementById("btn-deactivate-key").addEventListener("click", deactivateLicense);
  }

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  loadState();
  bindEvents();
  initPWAInstall();
  renderAll(true);
  verifyLicenseOnline();
})();
