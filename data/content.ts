import { PRICE_SHORT } from "./product";

export const benefits = [
  { value: "446", caption: "páginas para ler e testar no seu computador" },
  { value: "41", caption: "capítulos, um levando ao outro" },
  { value: "11", caption: "partes, do zero ao avançado" },
  { value: "4", caption: "projetos guiados completos" },
] as const;

export const audience = {
  title: "Antes de comprar: combina com você?",
  includedTitle: "É para você se…",
  excludedTitle: "Não é para você se…",
  included: [
    "Nunca programou e quer começar em ordem, do primeiro `console.log`.",
    "Já fez curso e ficou com buracos na base.",
    "Escreve JavaScript na tentativa e erro e quer entender coerção, escopo, `this` e o event loop.",
    "Quer chegar em funções, objetos, classes, módulos, DOM, Promises e APIs.",
    "Quer levar o JavaScript para o back-end com Node.js, Express e testes.",
  ],
  excluded: [
    "Quer curso em vídeo, mentoria ou aula ao vivo — o material é uma apostila em PDF.",
    "Quer certificado de conclusão — a apostila não emite certificado.",
    "Busca garantia de emprego — isso não faz parte do produto.",
    "Não quer abrir o editor e praticar: aqui você lê o capítulo e roda os exemplos no computador.",
  ],
} as const;

export const pain = {
  title: "Chega de vídeo sem escrever código.",
  paragraphs: [
    "Você assiste à aula, entende tudo e copia o exemplo. No dia seguinte abre o editor e a tela fica em branco.",
    "Se isso já aconteceu com você, o problema não foi falta de capacidade. Faltou escrever código. Nesta apostila cada assunto vem com um exemplo para você rodar e mexer no seu computador, no terminal ou no navegador.",
  ],
} as const;

export const workbook = {
  title: "Um capítulo puxa o outro, e você nunca fica perdido.",
  intro:
    "São 446 páginas em 41 capítulos. Começa na instalação do Node.js no Windows, macOS ou Linux e vai até closures, event loop, Promises, DOM, Node.js por dentro e APIs REST. Nada aparece antes da hora: cada capítulo usa só o que você já aprendeu.",
  includedTitle: "O que você recebe",
  pdfStats: [
    { value: "446", label: "páginas" },
    { value: "41", label: "capítulos" },
    { value: "11", label: "partes" },
  ],
  included: {
    pdf: "A apostila em PDF, com 446 páginas, 41 capítulos em 11 partes e sumário clicável para ir direto ao assunto.",
    callouts:
      "Quadros de Conceito, Cuidado, Dica e Versão, que destacam o que importa e onde é fácil errar.",
    code: "A pasta `codigos/` com todos os exemplos em `.js`, com o mesmo nome do livro. O resultado que aparece no PDF saiu desses arquivos rodando de verdade.",
    projects:
      "App de tarefas no navegador, extrato em CSV na linha de comando, API de livros e o painel de estoque do projeto final. Cada projeto vem com README e testes para você rodar e conferir se está certo.",
    appendices: "Para consultar quando precisar, sem sair da apostila.",
  },
  appendixItems: ["Terminal, Node.js e `npm`", "Guia de mensagens de erro", "Documentação e versões"],
  verifiedBadges: ["Node.js 24", "Node.js 26", "Google Chrome", "Offline"],
  verified:
    "Os exemplos completos e os projetos foram executados e conferidos no Node.js 24 e no Node.js 26, sem internet. Os exemplos de navegador foram conferidos num DOM simulado e no Google Chrome.",
  anchorLead: "Tudo isso",
  anchorNote: "PIX ou cartão. Acesso liberado na hora.",
  zipNote: "Você recebe um arquivo `.zip`. O PDF da apostila, com 446 páginas, e a pasta de códigos ficam dentro dele.",
  includedCta: `Quero minha apostila por ${PRICE_SHORT}`,
  pathTitle: "O caminho, parte por parte",
  parts: [
    {
      number: "I",
      title: "Primeiros passos",
      items: [
        "Instalar o Node.js e rodar código no terminal e no navegador",
        "Valores, tipos e variáveis com `let` e `const`",
        "Operadores, números e conversões",
      ],
    },
    {
      number: "II",
      title: "Controle de fluxo",
      items: ["Decisões com `if`, `switch`, `&&`, `||` e `??`", "Repetição com `for`, `while` e `for...of`"],
    },
    {
      number: "III",
      title: "Dados",
      items: ["Strings e Unicode", "Arrays e seus métodos", "Objetos, `Map`, `Set` e JSON"],
    },
    {
      number: "IV",
      title: "Funções e escopo",
      items: [
        "Funções e arrow functions",
        "Escopo, hoisting, TDZ e closures",
        "`this`, `call`, `apply` e `bind`",
        "Erros e exceções",
      ],
    },
    {
      number: "V",
      title: "Objetos a fundo",
      items: [
        "Protótipos, herança e descritores",
        "Classes com campos privados",
        "Módulos ESM e CommonJS",
      ],
    },
    {
      number: "VI",
      title: "Programação assíncrona",
      items: ["O event loop", "Callbacks e Promises", "`async`/`await` e cancelamento"],
    },
    {
      number: "VII",
      title: "JavaScript avançado",
      items: [
        "Iteradores, geradores e `Symbol`",
        "`Proxy`, `Reflect` e tagged templates",
        "Imutabilidade e programação funcional",
        "Memória e coleta de lixo",
        "Regex, datas e `Intl`",
        "JavaScript moderno, do ES2020 ao ES2026",
      ],
    },
    {
      number: "VIII",
      title: "JavaScript no navegador",
      items: ["O DOM: lendo e modificando a página", "Eventos e formulários", "HTTP, `fetch`, JSON e armazenamento"],
    },
    {
      number: "IX",
      title: "Node.js",
      items: [
        "Node.js por dentro: V8, libuv e o event loop",
        "`npm`, `package.json` e semver",
        "Arquivos, streams, `Buffer` e `EventEmitter`",
        "Servidor HTTP nativo e Express",
        "Uma API REST, CLI, worker threads e processos filhos",
      ],
    },
    {
      number: "X",
      title: "Qualidade profissional",
      items: ["Testes com `node:test` e depuração", "Segurança e desempenho", "Uma ponte para o TypeScript"],
    },
    {
      number: "XI",
      title: "Projetos",
      items: ["Três projetos práticos", "O projeto final: um painel de estoque full stack"],
    },
  ],
  projects: [
    { name: "Tarefas web", detail: "DOM, eventos e localStorage" },
    { name: "Extrato CLI", detail: "extratos em CSV no terminal" },
    { name: "API de livros", detail: "API REST só com node:http" },
    { name: "Painel de estoque", detail: "projeto final full stack, em tempo real" },
  ],
} as const;

export const studyMethod = {
  title: "Como você vai estudar",
  paragraphs: [
    "É simples: você lê o capítulo, roda o exemplo da pasta `codigos/` e, quando chega a hora, monta o projeto daquele assunto.",
    "Você só precisa de um computador com Windows, macOS ou Linux, o Node.js 24 ou mais novo, um navegador atual e um editor de texto. A instalação está no capítulo 1.",
  ],
  steps: ["Leia o capítulo", "Rode o exemplo", "Monte o projeto"],
  cta: `Quero minha apostila por ${PRICE_SHORT}`,
  note: `${PRICE_SHORT} no PIX ou no cartão.`,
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
  name: "Aprenda JavaScript de uma vez por todas",
  items: [
    "A apostila em PDF, com 446 páginas e 41 capítulos.",
    "A pasta `codigos/` com todos os exemplos em `.js`.",
    "4 projetos com README e testes, do app de tarefas ao painel de estoque.",
  ],
  delivery:
    "Assim que o pagamento é confirmado, você baixa um arquivo `.zip` na sua conta, com a apostila e a pasta de códigos dentro.",
  payment: "PIX ou cartão. Acesso liberado na hora.",
  cta: `Quero minha apostila por ${PRICE_SHORT}`,
} as const;

export const guarantee = {
  title: "Garantia de 7 dias",
  text: `Compre, abra a apostila e rode os primeiros exemplos. Se em até 7 dias você achar que não é para você, é só pedir o reembolso e devolvo os ${PRICE_SHORT}.`,
  note: "Garantia de 7 dias",
} as const;

export const finalCta = {
  title: "Comece sua jornada agora.",
  text: `Por ${PRICE_SHORT} você leva a apostila inteira e escreve hoje mesmo o seu primeiro código em JavaScript, no seu computador e no seu ritmo.`,
  cta: `Quero começar hoje por ${PRICE_SHORT}`,
  note: "PIX ou cartão, acesso assim que o pagamento é confirmado. Dúvidas? Me chama no Instagram",
  path: ["console.log", "closures", "async/await", "projeto final"],
} as const;
