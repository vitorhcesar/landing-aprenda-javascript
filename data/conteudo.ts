export const beneficios = [
  { numero: "351", legenda: "páginas na apostila" },
  { numero: "24", legenda: "capítulos em ordem" },
  { numero: "122", legenda: "desafios com validador" },
  { numero: "4", legenda: "projetos completos" },
] as const;

export const paraQuem = {
  titulo: "Para quem quer escrever Python de verdade.",
  e: [
    "Nunca programou e quer começar em ordem, do primeiro print.",
    "Já fez curso e ficou com buraco na base.",
    "Entende a teoria e trava na hora de escrever sozinho.",
    "Quer chegar em funções, arquivos, objetos, SQLite e testes.",
    "Já escreve Python e quer ver geradores, decoradores e concorrência.",
  ],
  nao: [
    "Procura curso em vídeo, mentoria ou aula ao vivo.",
    "Quer certificado ou promessa de emprego. Não tem certificado.",
    "Não vai instalar o Python nem escrever código.",
  ],
  fechamento: "Se o primeiro grupo descreve você, o próximo passo é o checkout.",
} as const;

export const dor = {
  titulo: "Chega de vídeo sem escrever código.",
  paragrafos: [
    "Assistir e copiar o exemplo não fixa. No dia seguinte, a tela fica em branco.",
    "A apostila vai do primeiro `print` ao orquestrador, em ordem. Os 122 desafios pedem o código. O gabarito espera a sua tentativa. O validador diz se passou.",
  ],
} as const;

export const apostila = {
  titulo: "351 páginas. 24 capítulos. 4 projetos.",
  intro:
    "Cada capítulo só usa o que o anterior ensinou. Do Windows, macOS ou Linux até objetos, SQLite, testes, concorrência e o projeto final.",
  recebeTitulo: "O que chega na apostila",
  recebe: [
    "PDF *Aprenda Python de UMA VEZ POR TODAS*: 351 páginas, 24 capítulos em 7 partes, sumário clicável.",
    "Quadros de Conceito, Cuidado, Dica e Versão.",
    "Pasta `codigos/`, com os exemplos em `.py`. A saída impressa no PDF saiu do código rodando de verdade.",
    "4 projetos com README e testes: biblioteca com SQLite, boletim em CSV, API de livros e o orquestrador final.",
    "3 apêndices: terminal, `venv` e `pip`; guia de erros; documentação oficial e versões.",
  ],
  conferido: "Exemplos conferidos em Python 3.11, 3.13 e 3.15, offline, só com a biblioteca padrão.",
  caminhoTitulo: "Os 24 capítulos, em 7 partes",
  partes: [
    {
      numero: "I",
      titulo: "Primeiros passos",
      itens: [
        "Instalar e rodar o Python",
        "Valores, variáveis, tipos, entrada e saída",
        "Contas, comparações e lógica",
      ],
    },
    {
      numero: "II",
      titulo: "Controle de fluxo",
      itens: ["`if`, `elif` e `else`", "`while` e `for`"],
    },
    {
      numero: "III",
      titulo: "Coleções",
      itens: ["Strings, listas, tuplas, conjuntos e dicionários"],
    },
    {
      numero: "IV",
      titulo: "Organizando o código",
      itens: [
        "Funções",
        "Erros e exceções",
        "Arquivos, CSV, JSON e linha de comando",
        "Módulos, pacotes, `venv` e `pip`",
      ],
    },
    {
      numero: "V",
      titulo: "Objetos e código idiomático",
      itens: [
        "Classes e objetos",
        "Comprehensions e geradores",
        "Decoradores, gerenciadores de contexto e `dataclasses`",
      ],
    },
    {
      numero: "VI",
      titulo: "Dados do mundo real",
      itens: [
        "Regex e leitura de HTML",
        "Datas, horas e SQLite",
        "Testes e depuração",
        "Três projetos completos",
      ],
    },
    {
      numero: "VII",
      titulo: "Python avançado",
      itens: [
        "`itertools` e `functools`",
        "Métodos especiais, descritores e metaclasses",
        "Estruturas de dados e algoritmos",
        "Tipos em execução e concorrência",
        "O projeto final: um orquestrador de etapas",
      ],
    },
  ],
  projetos: [
    { nome: "Biblioteca", detalhe: "com SQLite" },
    { nome: "Boletim", detalhe: "a partir de CSV" },
    { nome: "API de livros", detalhe: "com servidor local" },
    { nome: "Orquestrador de etapas", detalhe: "projeto final" },
  ],
} as const;

export const desafios = {
  titulo: "122 desafios. O validador diz se passou.",
  intro:
    "21 seções, do `print` ao orquestrador. Você preenche `001.py` até `122.py`. Cada seção só usa o que a anterior ensinou.",
  recebeTitulo: "O que chega nos desafios",
  recebe: [
    "PDF dos enunciados, sem resposta.",
    "PDF do gabarito comentado, para abrir *depois* de tentar.",
    "PDF do manual: instalar o Python, usar o terminal e ler o validador.",
    "Pasta `suas-respostas/`, com `001.py` até `122.py`.",
  ],
  validadorTitulo: "O `validar.py`",
  comandos: [
    { cmd: "python validar.py 3", efeito: "confere um desafio" },
    { cmd: "python validar.py secao 4", efeito: "confere uma seção" },
    { cmd: "python validar.py todos", efeito: "confere os 122" },
    { cmd: "python validar.py placar", efeito: "mostra o progresso" },
  ],
  comportamento:
    "Os testes olham o comportamento: casos de borda, entrada inválida e, quando o enunciado pede, regra de código. O retorno vem em português.",
  ritmo: "O material sugere cerca de 26 semanas. O ponto é não pular seção.",
  mapaTitulo: "As 21 seções, em ordem",
} as const;

export type Nivel =
  | "Do zero"
  | "Iniciante"
  | "Intermediário"
  | "Projetos"
  | "Avançado"
  | "Projeto final";

export type Secao = {
  n: number;
  titulo: string;
  de: number;
  ate: number;
  nivel: Nivel;
  span: string;
  detalhe?: string;
};

export const secoes: Secao[] = [
  { n: 1, titulo: "O computador obedece", de: 1, ate: 12, nivel: "Do zero", span: "md:col-span-7" },
  { n: 2, titulo: "Contas", de: 13, ate: 18, nivel: "Do zero", span: "md:col-span-5" },
  { n: 3, titulo: "Escolhas", de: 19, ate: 28, nivel: "Iniciante", span: "md:col-span-3" },
  { n: 4, titulo: "Repetir", de: 29, ate: 38, nivel: "Iniciante", span: "md:col-span-3" },
  { n: 5, titulo: "Palavras", de: 39, ate: 46, nivel: "Iniciante", span: "md:col-span-3" },
  { n: 6, titulo: "Listas", de: 47, ate: 52, nivel: "Iniciante", span: "md:col-span-3" },
  {
    n: 7,
    titulo: "Tuplas, conjuntos e dicionários",
    de: 53,
    ate: 59,
    nivel: "Iniciante",
    span: "md:col-span-4",
  },
  { n: 8, titulo: "Funções", de: 60, ate: 67, nivel: "Intermediário", span: "md:col-span-4" },
  {
    n: 9,
    titulo: "Erros, arquivos e linha de comando",
    de: 68,
    ate: 74,
    nivel: "Intermediário",
    span: "md:col-span-4",
  },
  { n: 10, titulo: "Objetos", de: 75, ate: 82, nivel: "Intermediário", span: "md:col-span-3" },
  { n: 11, titulo: "Python idiomático", de: 83, ate: 86, nivel: "Intermediário", span: "md:col-span-3" },
  { n: 12, titulo: "Por dentro da linguagem", de: 87, ate: 90, nivel: "Intermediário", span: "md:col-span-3" },
  { n: 13, titulo: "Regex e HTML", de: 91, ate: 93, nivel: "Intermediário", span: "md:col-span-3" },
  { n: 14, titulo: "Datas e banco de dados", de: 94, ate: 97, nivel: "Intermediário", span: "md:col-span-4" },
  { n: 15, titulo: "Testes e depuração", de: 98, ate: 99, nivel: "Intermediário", span: "md:col-span-4" },
  {
    n: 16,
    titulo: "Primeiros projetos",
    de: 100,
    ate: 102,
    nivel: "Projetos",
    span: "md:col-span-4",
    detalhe:
      "Conversor de moedas que consome API, gerenciador de tarefas de terminal com banco de dados e relatório financeiro a partir de CSV.",
  },
  {
    n: 17,
    titulo: "Iteração e funções avançadas",
    de: 103,
    ate: 107,
    nivel: "Avançado",
    span: "md:col-span-4",
  },
  {
    n: 18,
    titulo: "Modelo de dados e metaprogramação",
    de: 108,
    ate: 112,
    nivel: "Avançado",
    span: "md:col-span-4",
  },
  {
    n: 19,
    titulo: "Algoritmos e estruturas de dados",
    de: 113,
    ate: 117,
    nivel: "Avançado",
    span: "md:col-span-4",
  },
  {
    n: 20,
    titulo: "Tipos, concorrência e contexto",
    de: 118,
    ate: 121,
    nivel: "Avançado",
    span: "md:col-span-5",
  },
  {
    n: 21,
    titulo: "Projeto final avançado",
    de: 122,
    ate: 122,
    nivel: "Projeto final",
    span: "md:col-span-7",
    detalhe:
      "Orquestrador de tarefas com dependências, prioridades, tentativas e execução em paralelo.",
  },
];

export const combinacao = {
  titulo: "A apostila ensina. Os desafios cobram.",
  paragrafos: [
    "Os dois seguem o mesmo caminho, do primeiro `print` ao orquestrador. Lê o capítulo, roda o exemplo, abre o desafio daquele assunto.",
    "Travou de verdade? Consulta o gabarito daquele item e reescreve com as suas palavras.",
    "Você precisa de um computador, Python 3.11 ou mais novo, e um editor de texto.",
  ],
  passos: ["Capítulo da apostila", "Arquivo em suas-respostas/", "validar.py"],
  cta: "Quero a apostila e os 122 desafios",
  apoio: "Combo por R$ 44,00. PIX ou cartão. Acesso liberado na hora, depois da confirmação.",
} as const;

export const autor = {
  titulo: "Quem escreveu",
  paragrafos: [
    "Vítor H. Cesar, desenvolvedor Full Stack. Mais de 25 projetos de API e automação.",
    "A apostila e os desafios seguem essa mesma prática: exemplo que roda, projeto para abrir no computador, validador que diz se passou.",
  ],
  feitos: [
    { titulo: "Voz com IA", detalhe: "Integração em Python de ligações que a IA atende." },
    { titulo: "Pix", detalhe: "Gateway ponta a ponta, com filas (Redis/BullMQ) e Docker." },
    { titulo: "Fluxos", detalhe: "Editor visual com React Flow, num SaaS com mais de 1.000 usuários ativos." },
    { titulo: "WhatsApp", detalhe: "CRM de atendimento com IA." },
    { titulo: "E-commerce", detalhe: "E-commerce e automações." },
  ],
  suporte: "Suporte depois da compra, no Instagram",
  assinatura: "Vítor H. Cesar · Desenvolvedor Full Stack",
} as const;

export const depoimentosSecao = {
  titulo: "Quem já está estudando com o material",
} as const;

export const oferta = {
  titulo: "Leve o combo inteiro",
  nome: "Apostila + 122 desafios",
  preco: "R$ 44,00",
  itens: [
    "PDF da apostila, 351 páginas e 24 capítulos, com a pasta `codigos/`.",
    "122 desafios, gabarito comentado, manual, pasta `suas-respostas/` e o `validar.py`.",
  ],
  entrega:
    "Os arquivos entram na conta depois da confirmação: apostila em PDF com os códigos, desafios em PDF com gabarito e manual, mais o validador.",
  pagamento: "PIX ou cartão. Acesso liberado na hora após o pagamento.",
  cta: "Ir para o checkout por R$ 44",
  selos: ["PIX ou cartão", "Acesso na hora"],
} as const;

export const ctaFinal = {
  titulo: "Comece pelo checkout.",
  texto: "Apostila e 122 desafios por R$ 44,00. Você lê, escreve e confere. Do primeiro `print` ao projeto final.",
  cta: "Começar agora no checkout",
  apoio: "PIX ou cartão. Acesso liberado na hora após o pagamento. Suporte no Instagram",
} as const;
