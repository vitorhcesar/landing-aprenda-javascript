export const benefits = [
  { value: "351", caption: "páginas para ler e testar no seu computador" },
  { value: "24", caption: "capítulos, um levando ao outro" },
  { value: "7", caption: "partes, do zero ao avançado" },
  { value: "4", caption: "projetos completos para montar" },
] as const;

export const audience = {
  title: "Antes de comprar: combina com você?",
  includedTitle: "É para você se…",
  excludedTitle: "Não é para você se…",
  included: [
    "Nunca programou e quer começar em ordem, do primeiro print.",
    "Já fez curso e ficou com buracos na base.",
    "Entende a explicação, mas trava na hora de escrever sozinho.",
    "Quer dominar funções, arquivos, objetos, SQLite e testes.",
    "Já programa em Python e quer ver geradores, decoradores e concorrência.",
  ],
  excluded: [
    "Quer curso em vídeo, mentoria ou aula ao vivo — o material é uma apostila em PDF.",
    "Quer certificado de conclusão — a apostila não emite certificado.",
    "Busca promessa de emprego — isso não faz parte do produto.",
    "Não quer abrir o editor e praticar: aqui você lê o capítulo e roda os exemplos no computador.",
  ],
} as const;

export const pain = {
  title: "Chega de vídeo sem escrever código.",
  paragraphs: [
    "Você assiste à aula, entende tudo e copia o exemplo. No dia seguinte abre o editor e a tela fica em branco.",
    "Se isso já aconteceu com você, o problema não foi falta de capacidade. Faltou escrever código. Nesta apostila cada assunto vem com um exemplo para você rodar e mexer no seu computador.",
  ],
} as const;

export const workbook = {
  title: "Um capítulo puxa o outro, e você nunca fica perdido.",
  intro:
    "São 351 páginas em 24 capítulos. Começa na instalação do Python no Windows, macOS ou Linux e vai até objetos, SQLite, testes e concorrência. Nada aparece antes da hora: cada capítulo usa só o que você já aprendeu.",
  includedTitle: "O que você recebe",
  pdfStats: [
    { value: "351", label: "páginas" },
    { value: "24", label: "capítulos" },
    { value: "7", label: "partes" },
  ],
  included: {
    pdf: "A apostila em PDF, com 351 páginas, 24 capítulos em 7 partes e sumário clicável para ir direto ao assunto.",
    callouts:
      "Quadros de Conceito, Cuidado, Dica e Versão, que destacam o que importa e onde é fácil errar.",
    code: "A pasta `codigos/` com todos os exemplos em `.py`. O resultado que aparece no PDF saiu desses arquivos rodando de verdade.",
    projects:
      "Biblioteca com SQLite, boletim em CSV, API de livros e o orquestrador final. Cada projeto vem com README e testes para você rodar e conferir se está certo.",
    appendices: "Para consultar quando precisar, sem sair da apostila.",
  },
  appendixItems: ["Terminal, `venv` e `pip`", "Guia de erros", "Documentação e versões"],
  verifiedBadges: ["Python 3.11", "Python 3.13", "Python 3.15", "Offline", "Só biblioteca padrão"],
  verified:
    "Todos os exemplos foram testados no Python 3.11, 3.13 e 3.15 e rodam offline, só com a biblioteca padrão.",
  anchorLead: "Tudo isso",
  anchorNote: "PIX ou cartão. Acesso liberado na hora.",
  zipNote: "Você recebe um arquivo `.zip`. O PDF da apostila, com 351 páginas, fica dentro dele.",
  includedCta: "Quero minha apostila por R$\u00a037",
  pathTitle: "O caminho, parte por parte",
  parts: [
    {
      number: "I",
      title: "Primeiros passos",
      items: [
        "Instalar e rodar o Python",
        "Valores, variáveis, tipos, entrada e saída",
        "Contas, comparações e lógica",
      ],
    },
    {
      number: "II",
      title: "Controle de fluxo",
      items: ["`if`, `elif` e `else`", "`while` e `for`"],
    },
    {
      number: "III",
      title: "Coleções",
      items: ["Strings, listas, tuplas, conjuntos e dicionários"],
    },
    {
      number: "IV",
      title: "Organizando o código",
      items: [
        "Funções",
        "Erros e exceções",
        "Arquivos, CSV, JSON e linha de comando",
        "Módulos, pacotes, `venv` e `pip`",
      ],
    },
    {
      number: "V",
      title: "Objetos e código idiomático",
      items: [
        "Classes e objetos",
        "Comprehensions e geradores",
        "Decoradores, gerenciadores de contexto e `dataclasses`",
      ],
    },
    {
      number: "VI",
      title: "Dados do mundo real",
      items: [
        "Regex e leitura de HTML",
        "Datas, horas e SQLite",
        "Testes e depuração",
        "Três projetos completos",
      ],
    },
    {
      number: "VII",
      title: "Python avançado",
      items: [
        "`itertools` e `functools`",
        "Métodos especiais, descritores e metaclasses",
        "Estruturas de dados e algoritmos",
        "Tipos em execução e concorrência",
        "O projeto final: um orquestrador de etapas",
      ],
    },
  ],
  projects: [
    { name: "Biblioteca", detail: "com SQLite" },
    { name: "Boletim", detail: "a partir de CSV" },
    { name: "API de livros", detail: "com servidor local" },
    { name: "Orquestrador de etapas", detail: "projeto final" },
  ],
} as const;

export const studyMethod = {
  title: "Como você vai estudar",
  paragraphs: [
    "É simples: você lê o capítulo, roda o exemplo da pasta `codigos/` e, quando chega a hora, monta o projeto daquele assunto.",
    "Você só precisa de um computador com Windows, macOS ou Linux, o Python 3.11 ou mais novo e um editor de texto. A instalação está no capítulo 1.",
  ],
  steps: ["Leia o capítulo", "Rode o exemplo", "Monte o projeto"],
  cta: "Quero minha apostila por R$ 37",
  note: "R$ 37 no PIX ou no cartão.",
} as const;

export const author = {
  title: "Prazer, eu sou o Vítor",
  paragraphs: [
    "Sou desenvolvedor Full Stack e já entreguei mais de 60 projetos como APIs, automações, sistemas e muito mais.",
    "Programador aprende programando, por isso desenvolvi esta apostila do jeito que eu trabalho no dia a dia: exemplo que roda e projeto para abrir no computador.",
  ],
  highlights: [
    {
      title: "Voz com IA",
      detail: "Integração em Python de ligações que a IA atende.",
    },
    {
      title: "Pix",
      detail: "Gateway ponta a ponta, com filas (Redis/BullMQ) e Docker.",
    },
    {
      title: "Fluxos",
      detail: "Editor visual com React Flow, num SaaS com mais de 1.000 usuários ativos.",
    },
    { title: "WhatsApp", detail: "CRM de atendimento com IA." },
    { title: "E-commerce", detail: "Lojas online e automações." },
  ],
} as const;

export const testimonialsSection = {
  eyebrow: "Depoimentos",
  title: "O que dizem os alunos",
} as const;

export const offer = {
  title: "Tudo isso por um preço único",
  name: "Aprenda Python de uma vez por todas",
  items: [
    "A apostila em PDF, com 351 páginas e 24 capítulos.",
    "A pasta `codigos/` com todos os exemplos.",
    "4 projetos com README e testes, do boletim ao orquestrador.",
  ],
  delivery:
    "Assim que o pagamento é confirmado, você baixa um arquivo `.zip` na sua conta, com a apostila e a pasta de códigos dentro.",
  payment: "PIX ou cartão. Acesso liberado na hora.",
  cta: "Quero minha apostila por R$ 37",
} as const;

export const guarantee = {
  title: "Garantia de 7 dias",
  text: "Compre, abra a apostila e rode os primeiros exemplos. Se em até 7 dias você achar que não é para você, é só pedir o reembolso e devolvo os R$ 37.",
  note: "Garantia de 7 dias",
} as const;

export const finalCta = {
  title: "Comece sua jornada agora.",
  text: "Por R$ 37 você leva a apostila inteira e escreve hoje mesmo o seu primeiro código em Python, no seu computador e no seu ritmo.",
  cta: "Quero começar hoje por R$ 37",
  note: "PIX ou cartão, acesso assim que o pagamento é confirmado. Dúvidas? Me chama no Instagram",
  path: ["print", "funções", "objetos", "projeto final"],
} as const;
