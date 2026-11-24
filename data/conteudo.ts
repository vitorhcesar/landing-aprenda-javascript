export const beneficios = [
  { numero: "351", legenda: "páginas na apostila" },
  { numero: "24", legenda: "capítulos em ordem" },
  { numero: "7", legenda: "partes, do zero ao avançado" },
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
    "A apostila vai do primeiro `print` ao orquestrador, em ordem. Cada capítulo só usa o que o anterior ensinou, com exemplos para rodar no seu computador.",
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

export const combinacao = {
  titulo: "A apostila ensina em ordem.",
  paragrafos: [
    "O caminho vai do primeiro `print` ao orquestrador. Lê o capítulo, roda o exemplo e abre o projeto daquele assunto.",
    "Cada capítulo só usa o que o anterior ensinou. Os códigos ficam na pasta para você rodar no seu computador.",
    "Você precisa de um computador, Python 3.11 ou mais novo, e um editor de texto.",
  ],
  passos: ["Capítulo da apostila", "Exemplo em codigos/", "Projeto no computador"],
  cta: "Quero a apostila por R$ 37",
  apoio: "R$ 37,00. PIX ou cartão. Acesso liberado na hora, depois da confirmação.",
} as const;

export const autor = {
  titulo: "Quem escreveu",
  paragrafos: [
    "Vítor H. Cesar, desenvolvedor Full Stack. Mais de 25 projetos de API e automação.",
    "A apostila segue essa mesma prática: exemplo que roda e projeto para abrir no computador.",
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
  titulo: "A apostila",
  nome: "Aprenda Python de uma vez por todas",
  preco: "R$ 37,00",
  itens: [
    "PDF da apostila, 351 páginas e 24 capítulos, com a pasta `codigos/`.",
    "4 projetos com README e testes, do boletim ao orquestrador.",
  ],
  entrega: "Os arquivos entram na conta depois da confirmação: a apostila em PDF e a pasta com os códigos.",
  pagamento: "PIX ou cartão. Acesso liberado na hora após o pagamento.",
  cta: "Ir para o checkout por R$ 37",
  selos: ["PIX ou cartão", "Acesso na hora"],
} as const;

export const ctaFinal = {
  titulo: "Comece pelo checkout.",
  texto: "A apostila por R$ 37,00. Você lê o capítulo e roda o exemplo. Do primeiro `print` ao projeto final.",
  cta: "Começar agora por R$ 37",
  apoio: "PIX ou cartão. Acesso liberado na hora após o pagamento. Suporte no Instagram",
} as const;
