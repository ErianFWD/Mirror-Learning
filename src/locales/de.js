const de = {
  navigation: { label: "Hauptnavigation", home: "Start", study: "Lernen", history: "Verlauf", admin: "Adminbereich" },
  header: { openMenu: "Navigation öffnen", closeMenu: "Navigation schließen", login: "Anmelden", logout: "Abmelden", studentRole: "Lernende", adminRole: "Administrator" },
  language: { label: "Sprache" },
  home: {
    eyebrow: "Dein Lernbereich", title: "Lerne, indem du dein Wissen spiegelst.",
    intro: "Verwandle deine Notizen in Erklärungen, Fragen und neue Möglichkeiten, dein Wissen zu prüfen.",
    start: "Mit dem Lernen beginnen", openAccess: "Du kannst die Anwendung ohne Konto erkunden und nutzen.",
    toolsTitle: "Vier Perspektiven auf dein Wissen", toolsIntro: "Wähle, wie du dein Material umwandeln möchtest. Die KI-Integration folgt in einer späteren Phase.",
    tools: {
      summary: { title: "Zusammenfassen", text: "Erkenne und bewahre die wichtigsten Gedanken." },
      explain: { title: "Erklären", text: "Wiederhole ein Thema mit der gewünschten Detailtiefe." },
      questions: { title: "Fragen erstellen", text: "Übe, dich an die wichtigsten Punkte zu erinnern." },
      quiz: { title: "Quiz erstellen", text: "Überprüfe dein Wissen Schritt für Schritt." },
    },
  },
  study: {
    eyebrow: "Lernbereich", title: "Vom Material zum gespiegelten Wissen", intro: "Schreibe oder füge deine Notizen ein und wähle eine Lernform.",
    materialTitle: "Dein Material", materialHelp: "Gib Inhalte ein, die du verstehen oder üben möchtest.",
    placeholder: "Füge hier deine Notizen, eine Erklärung oder den zu lernenden Inhalt ein...", characterCount: "{count} Zeichen",
    level: "Erklärungsniveau", levels: { basic: "Grundlegend", intermediate: "Mittel", advanced: "Fortgeschritten" },
    actionsLabel: "Lernwerkzeuge", actions: { summary: "Zusammenfassen", explain: "Erklären", questions: "Fragen", quiz: "Quiz erstellen" },
    mirrorLabel: "Mirror Learning", resultTitle: "Gespiegeltes Wissen", emptyTitle: "Dein Ergebnis erscheint hier", emptyText: "Füge Material hinzu und wähle ein Werkzeug.",
    previewTitle: "Ablauf vorbereitet", previewText: "Die Oberfläche ist bereit. Die Generierung mit Künstlicher Intelligenz wird später verbunden.",
    clear: "Leeren", copy: "Kopieren", copied: "Kopiert", validation: "Schreibe mindestens 20 Zeichen, um ein Werkzeug zu verwenden.",
  },
  history: {
    eyebrow: "Dein Weg", title: "Lernverlauf", intro: "Sieh gespeicherte Ergebnisse an und lerne hier weiter.",
    guestTitle: "Melde dich an, um deinen Fortschritt zu speichern", guestText: "Du kannst den Lernbereich als Gast nutzen. Mit einem Konto bleibt dein Verlauf auf diesem Gerät erhalten.",
    login: "Anmelden", emptyTitle: "Noch keine gespeicherten Ergebnisse", emptyText: "Gespeicherte Lernaktivitäten erscheinen in diesem Bereich.",
  },
  admin: {
    eyebrow: "Administratormodus", title: "Adminbereich", intro: "Dieser Bereich ist vom normalen Lernbereich getrennt.",
    preparedTitle: "Struktur vorbereitet", preparedText: "Administrative Rechte und Navigation sind vorbereitet. Verwaltungswerkzeuge werden später definiert.",
    deniedTitle: "Dieser Bereich ist nur für die Administration", deniedText: "Kehre zum Lernbereich zurück, um Mirror Learning weiter zu nutzen.", back: "Zur Startseite",
  },
  auth: {
    title: "Anmelden", intro: "Öffne eine akademische Demonstrationssitzung.", email: "E-Mail-Adresse", password: "Passwort", emailPlaceholder: "name@beispiel.de",
    passwordPlaceholder: "Passwort eingeben", submit: "Weiter", cancel: "Abbrechen", invalidEmail: "Gib eine gültige E-Mail-Adresse ein.", invalidPassword: "Das Passwort muss mindestens 6 Zeichen enthalten.",
    demoNotice: "Diese Sitzung ist eine Frontend-Simulation und keine sichere Authentifizierung.", adminHint: "Verwende admin@mirrorlearning.demo, um den Administratormodus zu prüfen.",
  },
  logout: { title: "Abmelden", message: "Möchtest du dich wirklich abmelden?", cancel: "Abbrechen", confirm: "Abmelden" },
  common: { close: "Schließen", backHome: "Zur Startseite" },
  notFound: { title: "Seite nicht gefunden", text: "Die gesuchte Seite ist nicht verfügbar." },
  footer: "Ein ruhiger Ort zum Lernen.",
};

export default de;
