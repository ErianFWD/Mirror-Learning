const pt = {
  navigation: { label: "Navegação principal", home: "Início", study: "Estudar", history: "Histórico", admin: "Painel administrativo" },
  header: { openMenu: "Abrir navegação", closeMenu: "Fechar navegação", login: "Entrar", logout: "Sair", studentRole: "Estudante", adminRole: "Administrador" },
  language: { label: "Idioma" },
  home: {
    eyebrow: "Seu espaço de estudo", title: "Aprenda refletindo o que você sabe.",
    intro: "Transforme suas anotações em explicações, perguntas e novas formas de verificar seu conhecimento.",
    start: "Começar a estudar", openAccess: "Você pode explorar e estudar sem criar uma conta.",
    toolsTitle: "Quatro formas de olhar para o seu conhecimento", toolsIntro: "Escolha como transformar seu material. A integração com IA será adicionada em uma próxima etapa.",
    tools: {
      summary: { title: "Resumir", text: "Identifique e preserve as ideias essenciais." },
      explain: { title: "Explicar", text: "Revise um tema com o nível de detalhe necessário." },
      questions: { title: "Gerar perguntas", text: "Pratique recordando os pontos mais importantes." },
      quiz: { title: "Criar quiz", text: "Verifique o que aprendeu passo a passo." },
    },
  },
  study: {
    eyebrow: "Área de estudo", title: "Do seu material ao conhecimento refletido", intro: "Escreva ou cole suas anotações e escolha como estudar.",
    materialTitle: "Seu material", materialHelp: "Insira o conteúdo que deseja compreender ou praticar.",
    placeholder: "Cole aqui suas anotações, uma explicação ou o conteúdo que precisa estudar...", characterCount: "{count} caracteres",
    level: "Nível de explicação", levels: { basic: "Básico", intermediate: "Intermediário", advanced: "Avançado" },
    actionsLabel: "Ferramentas de estudo", actions: { summary: "Resumir", explain: "Explicar", questions: "Perguntas", quiz: "Criar quiz" },
    mirrorLabel: "Mirror Learning", resultTitle: "Conhecimento refletido", emptyTitle: "Seu resultado aparecerá aqui", emptyText: "Adicione material e escolha uma ferramenta para começar.",
    previewTitle: "Fluxo preparado", previewText: "A interface está pronta. A geração por Inteligência Artificial será conectada em uma etapa posterior.",
    clear: "Limpar", copy: "Copiar", copied: "Copiado", validation: "Escreva pelo menos 20 caracteres para usar uma ferramenta.",
  },
  history: {
    eyebrow: "Seu percurso", title: "Histórico de estudo", intro: "Revise resultados salvos e continue estudando aqui.",
    guestTitle: "Entre para salvar seu progresso", guestText: "Você pode usar a área de estudo como visitante. Uma conta permite manter o histórico neste dispositivo.",
    login: "Entrar", emptyTitle: "Ainda não há resultados salvos", emptyText: "As atividades salvas aparecerão neste espaço.",
  },
  admin: {
    eyebrow: "Modo administrador", title: "Painel administrativo", intro: "Esta área é separada do espaço normal do estudante.",
    preparedTitle: "Estrutura preparada", preparedText: "As permissões e a navegação administrativa estão prontas. As ferramentas de gestão serão definidas depois.",
    deniedTitle: "Esta seção é apenas para administração", deniedText: "Volte à área de estudo para continuar usando Mirror Learning.", back: "Voltar ao início",
  },
  auth: {
    title: "Entrar", intro: "Acesse uma sessão acadêmica de demonstração.", email: "E-mail", password: "Senha", emailPlaceholder: "nome@exemplo.com",
    passwordPlaceholder: "Digite uma senha", submit: "Continuar", cancel: "Cancelar", invalidEmail: "Digite um e-mail válido.", invalidPassword: "A senha deve ter pelo menos 6 caracteres.",
    demoNotice: "Esta sessão é uma simulação frontend e não representa autenticação segura.", adminHint: "Para revisar o modo administrador, use admin@mirrorlearning.demo.",
  },
  logout: { title: "Sair", message: "Tem certeza de que deseja sair?", cancel: "Cancelar", confirm: "Sair" },
  common: { close: "Fechar", backHome: "Voltar ao início" },
  notFound: { title: "Página não encontrada", text: "A página que você procura não está disponível." },
  footer: "Um lugar tranquilo para estudar.",
};

export default pt;
