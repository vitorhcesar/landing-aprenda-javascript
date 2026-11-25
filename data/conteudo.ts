export const beneficios = [
  { numero: "351", legenda: "páginas para ler e testar no seu computador" },
  { numero: "24", legenda: "capítulos, um levando ao outro" },
  { numero: "7", legenda: "partes, do zero ao avançado" },
  { numero: "4", legenda: "projetos completos para montar" },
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
} as const;

export const dor = {
  titulo: "Chega de vídeo sem escrever código.",
  paragrafos: [
    "Você assiste à aula, entende tudo e copia o exemplo. No dia seguinte abre o editor e a tela fica em branco.",
    "Se isso já aconteceu com você, o problema não foi falta de capacidade. Faltou escrever código. Nesta apostila cada assunto vem com um exemplo para você rodar e mexer no seu computador.",
  ],
} as const;

export const apostila = {
  titulo: "Um capítulo puxa o outro, e você nunca fica perdido.",
  intro:
    "São 351 páginas em 24 capítulos. Começa na instalação do Python no Windows, macOS ou Linux e vai até objetos, SQLite, testes e concorrência. Nada aparece antes da hora: cada capítulo usa só o que você já aprendeu.",
  recebeTitulo: "O que você recebe",
  recebe: {
    pdf: "A apostila em PDF, com 351 páginas, 24 capítulos em 7 partes e sumário clicável para ir direto ao assunto.",
    quadros:
      "Quadros de Conceito, Cuidado, Dica e Versão, que destacam o que importa e onde é fácil errar.",
    codigos:
      "A pasta `codigos/` com todos os exemplos em `.py`. O resultado que aparece no PDF saiu desses arquivos rodando de verdade.",
    projetos:
      "4 projetos com README e testes: biblioteca com SQLite, boletim em CSV, API de livros e o orquestrador final.",
    apendices:
      "3 apêndices para consultar quando precisar: terminal, `venv` e `pip`, guia de erros, documentação oficial e versões.",
  },
  conferido:
    "Todos os exemplos foram testados no Python 3.11, 3.13 e 3.15 e rodam offline, só com a biblioteca padrão.",
  caminhoTitulo: "O caminho, parte por parte",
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
  titulo: "Como você vai estudar",
  paragrafos: [
    "É simples: você lê o capítulo, roda o exemplo da pasta `codigos/` e, quando chega a hora, monta o projeto daquele assunto.",
    "Você só precisa de um computador com Windows, macOS ou Linux, o Python 3.11 ou mais novo e um editor de texto. A instalação está no capítulo 1.",
  ],
  passos: ["Leia o capítulo", "Rode o exemplo", "Monte o projeto"],
  cta: "Quero minha apostila por R$ 37",
  apoio: "R$ 37 no PIX ou no cartão.",
} as const;

export const autor = {
  titulo: "Prazer, eu sou o Vítor",
  paragrafos: [
    "Sou desenvolvedor Full Stack e já entreguei mais de 60 projetos como APIs, automações, sistemas e muito mais.",
    "Programador aprende programando, por isso desenvolvi esta apostila do jeito que eu trabalho no dia a dia: exemplo que roda e projeto para abrir no computador.",
  ],
  feitos: [
    {
      titulo: "Voz com IA",
      detalhe: "Integração em Python de ligações que a IA atende.",
    },
    {
      titulo: "Pix",
      detalhe: "Gateway ponta a ponta, com filas (Redis/BullMQ) e Docker.",
    },
    {
      titulo: "Fluxos",
      detalhe:
        "Editor visual com React Flow, num SaaS com mais de 1.000 usuários ativos.",
    },
    { titulo: "WhatsApp", detalhe: "CRM de atendimento com IA." },
    { titulo: "E-commerce", detalhe: "Lojas online e automações." },
  ],
  suporte: "Comprou e travou em algum ponto? Me chama no Instagram",
} as const;

export const depoimentosSecao = {
  titulo: "Quem já está estudando com o material",
} as const;

export const oferta = {
  titulo: "Tudo isso por R$ 37",
  nome: "Aprenda Python de uma vez por todas",
  preco: "R$ 37,00",
  itens: [
    "A apostila em PDF, com 351 páginas e 24 capítulos.",
    "A pasta `codigos/` com todos os exemplos.",
    "4 projetos com README e testes, do boletim ao orquestrador.",
  ],
  entrega:
    "Assim que o pagamento é confirmado, a apostila e a pasta de códigos ficam liberadas na sua conta para baixar.",
  pagamento: "PIX ou cartão. Acesso liberado na hora.",
  cta: "Quero minha apostila por R$ 37",
} as const;

export const garantia = {
  titulo: "Garantia de 7 dias",
  texto:
    "Compre, abra a apostila e rode os primeiros exemplos. Se em até 7 dias você achar que não é para você, é só pedir o reembolso e devolvo os R$ 37.",
  apoio: "Garantia de 7 dias",
} as const;

export const ctaFinal = {
  titulo: "Comece sua jornada agora.",
  texto:
    "Por R$ 37 você leva a apostila inteira e escreve hoje mesmo o seu primeiro código em Python, no seu computador e no seu ritmo.",
  cta: "Quero começar hoje por R$ 37",
  apoio:
    "PIX ou cartão, acesso assim que o pagamento é confirmado. Dúvidas? Me chama no Instagram",
  trilha: ["print", "funções", "objetos", "projeto final"],
} as const;
