const fr = {
  navigation: { label: "Navigation principale", home: "Accueil", study: "Étudier", history: "Historique", admin: "Panneau administratif" },
  header: { openMenu: "Ouvrir la navigation", closeMenu: "Fermer la navigation", login: "Se connecter", logout: "Se déconnecter", studentRole: "Étudiant", adminRole: "Administrateur" },
  language: { label: "Langue" },
  home: {
    eyebrow: "Votre espace d'étude", title: "Apprenez en reflétant ce que vous savez.",
    intro: "Transformez vos notes en explications, questions et nouvelles façons de vérifier vos connaissances.",
    start: "Commencer à étudier", openAccess: "Vous pouvez explorer et étudier sans créer de compte.",
    toolsTitle: "Quatre façons d'observer vos connaissances", toolsIntro: "Choisissez comment transformer votre contenu. L'intégration de l'IA sera ajoutée lors d'une prochaine étape.",
    tools: {
      summary: { title: "Résumer", text: "Identifiez et conservez les idées essentielles." },
      explain: { title: "Expliquer", text: "Révisez un sujet avec le niveau de détail souhaité." },
      questions: { title: "Générer des questions", text: "Entraînez-vous à retenir les points importants." },
      quiz: { title: "Créer un quiz", text: "Vérifiez vos acquis étape par étape." },
    },
  },
  study: {
    eyebrow: "Espace d'étude", title: "De votre contenu aux connaissances reflétées", intro: "Écrivez ou collez vos notes et choisissez comment les étudier.",
    materialTitle: "Votre contenu", materialHelp: "Saisissez le contenu que vous souhaitez comprendre ou pratiquer.",
    placeholder: "Collez ici vos notes, une explication ou le contenu à étudier...", characterCount: "{count} caractères",
    level: "Niveau d'explication", levels: { basic: "Basique", intermediate: "Intermédiaire", advanced: "Avancé" },
    actionsLabel: "Outils d'étude", actions: { summary: "Résumer", explain: "Expliquer", questions: "Questions", quiz: "Créer un quiz" },
    mirrorLabel: "Mirror Learning", resultTitle: "Connaissances reflétées", emptyTitle: "Votre résultat apparaîtra ici", emptyText: "Ajoutez du contenu et choisissez un outil pour commencer.",
    previewTitle: "Parcours préparé", previewText: "L'interface est prête. La génération par Intelligence Artificielle sera connectée lors d'une étape ultérieure.",
    clear: "Effacer", copy: "Copier", copied: "Copié", validation: "Écrivez au moins 20 caractères pour utiliser un outil.",
  },
  history: {
    eyebrow: "Votre parcours", title: "Historique d'étude", intro: "Consultez les résultats enregistrés et poursuivez vos études ici.",
    guestTitle: "Connectez-vous pour enregistrer vos progrès", guestText: "Vous pouvez utiliser l'espace d'étude comme invité. Un compte permet de conserver l'historique sur cet appareil.",
    login: "Se connecter", emptyTitle: "Aucun résultat enregistré", emptyText: "Les activités enregistrées apparaîtront dans cet espace.",
  },
  admin: {
    eyebrow: "Mode administrateur", title: "Panneau administratif", intro: "Cette zone est séparée de l'espace étudiant normal.",
    preparedTitle: "Structure préparée", preparedText: "Les autorisations et la navigation administrative sont prêtes. Les outils de gestion seront définis plus tard.",
    deniedTitle: "Cette section est réservée à l'administration", deniedText: "Retournez à l'espace d'étude pour continuer à utiliser Mirror Learning.", back: "Retour à l'accueil",
  },
  auth: {
    title: "Se connecter", intro: "Accédez à une session académique de démonstration.", email: "Adresse e-mail", password: "Mot de passe", emailPlaceholder: "nom@exemple.com",
    passwordPlaceholder: "Saisissez un mot de passe", submit: "Continuer", cancel: "Annuler", invalidEmail: "Saisissez une adresse e-mail valide.", invalidPassword: "Le mot de passe doit contenir au moins 6 caractères.",
    demoNotice: "Cette session est une simulation frontend et ne représente pas une authentification sécurisée.", adminHint: "Pour consulter le mode administrateur, utilisez admin@mirrorlearning.demo.",
  },
  logout: { title: "Se déconnecter", message: "Voulez-vous vraiment vous déconnecter ?", cancel: "Annuler", confirm: "Se déconnecter" },
  common: { close: "Fermer", backHome: "Retour à l'accueil" },
  notFound: { title: "Page introuvable", text: "La page recherchée n'est pas disponible." },
  footer: "Un lieu calme pour étudier.",
};

export default fr;
