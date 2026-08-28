const en = {
  navigation: { label: "Main navigation", home: "Home", study: "Study", history: "History", admin: "Admin panel" },
  header: { openMenu: "Open navigation", closeMenu: "Close navigation", login: "Sign in", logout: "Sign out", studentRole: "Student", adminRole: "Administrator" },
  language: { label: "Language" },
  home: {
    eyebrow: "Your study space", title: "Learn by reflecting what you know.",
    intro: "Turn your notes into explanations, questions, and new ways to check your knowledge.",
    start: "Start studying", openAccess: "You can explore and study without creating an account.",
    toolsTitle: "Four ways to look at your knowledge",
    toolsIntro: "Choose how to transform your material. AI integration will be added in a future stage.",
    tools: {
      summary: { title: "Summarize", text: "Identify and preserve the essential ideas." },
      explain: { title: "Explain", text: "Review a topic at the level of detail you need." },
      questions: { title: "Generate questions", text: "Practice recalling the most important points." },
      quiz: { title: "Create quiz", text: "Check what you learned step by step." },
    },
  },
  study: {
    eyebrow: "Study area", title: "From your material to reflected knowledge", intro: "Write or paste your notes and choose how you want to study them.",
    materialTitle: "Your material", materialHelp: "Enter the content you want to understand or practice.",
    placeholder: "Paste your notes, an explanation, or the content you need to study here...", characterCount: "{count} characters",
    level: "Explanation level", levels: { basic: "Basic", intermediate: "Intermediate", advanced: "Advanced" },
    actionsLabel: "Study tools", actions: { summary: "Summarize", explain: "Explain", questions: "Questions", quiz: "Create quiz" },
    mirrorLabel: "Mirror Learning", resultTitle: "Reflected knowledge", emptyTitle: "Your result will appear here",
    emptyText: "Add material and choose a tool to begin.", previewTitle: "Flow prepared",
    previewText: "The interface is ready. Artificial Intelligence generation will be connected in a later stage.",
    clear: "Clear", copy: "Copy", copied: "Copied", validation: "Write at least 20 characters to use a tool.",
  },
  history: {
    eyebrow: "Your journey", title: "Study history", intro: "Review saved results and continue studying here.",
    guestTitle: "Sign in to save your progress", guestText: "You can use the study area as a guest. An account lets you keep history on this device.",
    login: "Sign in", emptyTitle: "No saved results yet", emptyText: "Saved study activities will appear in this space.",
  },
  admin: {
    eyebrow: "Administrator mode", title: "Admin panel", intro: "This area is separate from the regular student space.",
    preparedTitle: "Structure prepared", preparedText: "Administrative permissions and navigation are ready. Management tools will be defined later.",
    deniedTitle: "This section is for administration only", deniedText: "Return to the study area to continue using Mirror Learning.", back: "Back to home",
  },
  auth: {
    title: "Sign in", intro: "Access an academic demonstration session.", email: "Email address", password: "Password",
    emailPlaceholder: "name@example.com", passwordPlaceholder: "Enter a password", submit: "Continue", cancel: "Cancel",
    invalidEmail: "Enter a valid email address.", invalidPassword: "The password must contain at least 6 characters.",
    demoNotice: "This session is a frontend simulation and does not represent secure authentication.",
    adminHint: "To review administrator mode, use admin@mirrorlearning.demo.",
  },
  logout: { title: "Sign out", message: "Are you sure you want to sign out?", cancel: "Cancel", confirm: "Sign out" },
  common: { close: "Close", backHome: "Back to home" },
  notFound: { title: "Page not found", text: "The page you are looking for is not available." },
  footer: "A calm place to study.",
};

export default en;
