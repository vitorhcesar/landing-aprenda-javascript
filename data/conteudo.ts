export const paraQuem = {
  titulo: "Essa página não é para todo mundo.",
  e: [
    "Quem nunca programou e quer começar do jeito certo, entendendo cada linha, sem pular de vídeo em vídeo.",
    "Quem já fez curso, mas ficou com buracos na base e quer preencher de uma vez, em ordem.",
    "Quem entende a teoria e trava na hora de escrever o código sozinho.",
    "Quem quer chegar no que aparece em vaga júnior: funções, erros, arquivos, orientação a objetos, regex, datas, SQLite e testes.",
    "Quem já escreve Python e quer entender o que acontece por baixo: geradores, decoradores, descritores, metaclasses e concorrência.",
  ],
  nao: [
    "Quem procura curso em vídeo, mentoria ou aula ao vivo. Isto é apostila em PDF + desafios para você resolver no computador.",
    'Quem quer certificado, promessa de emprego ou "ficar avançado em sete dias". Não tem certificado, e o ritmo sugerido dos desafios é de cerca de 26 semanas, no seu tempo.',
    "Quem não quer instalar o Python nem escrever código. Sem isso, o material não funciona.",
    "Quem já domina o Python avançado e só quer uma lista solta de problemas. Aqui a trilha é guiada, do zero ao projeto final, e a apostila também começa do começo.",
  ],
  fechamento:
    "Se você se reconheceu no primeiro grupo, continua. Se o segundo descreve o que você está buscando, esta não é a sua compra — e tudo bem.",
} as const;

export const dor = {
  titulo: "Chega de pular de vídeo em vídeo sem entender o porquê das coisas.",
  paragrafos: [
    "Você assiste a aula, copia o exemplo, sente que entendeu. No dia seguinte, na hora de fazer sozinho, a mente esvazia. Ou pior: você \"já fez um curso\", mas sempre encontra um buraco — funções até vão, arquivos travam, orientação a objetos vira um emaranhado, e o avançado (decoradores, concorrência, o que a documentação chama de metaprogramação) parece outro idioma.",
    "Não falta conteúdo na internet. Falta uma ordem. Falta cada capítulo usar só o que o anterior já ensinou. E falta sentar e escrever o programa, com alguém (ou um corretor) dizendo se passou ou o que ainda não bate.",
    "É isso que esta combinação faz. A apostila te leva do primeiro `print` até um orquestrador de etapas, com exemplos que rodam de verdade no seu computador. Os 122 desafios pegam o mesmo caminho e te obrigam a escrever o código — com gabarito para consultar depois de tentar, e um validador que confere um desafio, uma seção ou a trilha inteira.",
    "No fim, você não \"viu Python\". Você tem um livro de referência, projetos que pode abrir e estudar linha por linha, e uma pasta com 122 arquivos que *você* preencheu.",
  ],
} as const;

export const apostila = {
  titulo: "A apostila: 351 páginas, 24 capítulos, 4 projetos. Em ordem.",
  intro:
    "Não é um resumo nem um caderno de anotações. É um livro: cada capítulo só usa o que os anteriores ensinaram. Você começa instalando o Python no Windows, no macOS ou no Linux, passa por decisões, laços, coleções, funções, arquivos, orientação a objetos, banco de dados e testes, e termina em metaprogramação, concorrência, algoritmos e um projeto final completo.",
  recebeTitulo: "O que você recebe",
  recebe: [
    "O PDF *Aprenda Python de UMA VEZ POR TODAS*: 351 páginas, 24 capítulos em 7 partes, sumário clicável e marcadores de navegação.",
    "Quadros de Conceito, Cuidado, Dica e Versão, para destacar o que importa e os erros mais comuns.",
    "A pasta `codigos/`, com os exemplos de cada capítulo em arquivos `.py`, com o mesmo nome que aparece no livro. Toda saída impressa no PDF foi gerada rodando o código de verdade.",
    "4 projetos guiados completos, cada um com README e testes: uma biblioteca com SQLite, um boletim a partir de CSV, uma API de livros com servidor local e o orquestrador de etapas do projeto final.",
    "3 apêndices para o dia a dia: terminal, ambientes virtuais e `pip`; guia de mensagens de erro; documentação oficial e mapa de versões.",
  ],
  conferido:
    "Os exemplos foram conferidos automaticamente em Python 3.11, 3.13 e 3.15, sem internet, só com a biblioteca padrão. Nada de serviço pago, conta ou instalação extra.",
  caminhoTitulo: "O caminho dos 24 capítulos, em 7 partes",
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
  titulo: "Os 122 desafios: você escreve o código. O corretor te diz se passou.",
  intro:
    "Não é uma lista solta de problemas. É uma trilha única, em 21 seções: cada uma só usa o que as anteriores ensinaram. Você começa no `print`, passa por arquivos, SQLite, testes e consumo de API, e termina em descritores, metaclasses, concorrência e um orquestrador de tarefas com threads.",
  recebeTitulo: "O que você recebe",
  recebe: [
    "O PDF dos desafios — enunciados, sem resposta.",
    "O PDF do gabarito comentado: uma resposta e uma explicação para cada desafio, para abrir *depois* de tentar.",
    "O PDF do manual: como instalar o Python, usar o terminal, rodar o validador e ler as mensagens quando o teste falha.",
    "A pasta `suas-respostas/`, com 122 arquivos `.py` prontos para você preencher (`001.py` até `122.py`).",
  ],
  validadorTitulo: "O `validar.py`, o corretor automático",
  comandos: [
    { cmd: "python validar.py 3", efeito: "confere um desafio" },
    { cmd: "python validar.py secao 4", efeito: "confere uma seção inteira" },
    { cmd: "python validar.py todos", efeito: "confere os 122" },
    { cmd: "python validar.py placar", efeito: "mostra o seu progresso, seção por seção" },
  ],
  comportamento:
    'Os testes conferem comportamento, não só a saída de um exemplo: casos de borda, entradas inválidas e, quando o enunciado pede, regras de código ("sem usar `if`", por exemplo). O feedback aparece em português.',
  trilha:
    "Do zero (seções 1 e 2: o computador obedece, contas) ao iniciante (escolhas, repetir, palavras, listas, tuplas, conjuntos e dicionários), ao intermediário (funções, arquivos e linha de comando, objetos, Python idiomático, decoradores, regex, datas, SQLite, testes) e aos três primeiros projetos: um conversor de moedas que consome API, um gerenciador de tarefas de terminal com banco de dados e um relatório financeiro a partir de CSV. Na parte avançada (20 desafios): iteradores, `itertools` e `functools`; modelo de dados e metaprogramação; algoritmos; `threading` e `asyncio`. No fim, o projeto 122: um orquestrador de tarefas com dependências, prioridades, tentativas e execução em paralelo.",
  ritmo:
    "O próprio material sugere um ritmo de cerca de 26 semanas. Sem pressa. O ponto é não pular seção.",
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
  titulo: "A apostila ensina. Os desafios cobram. Os dois se encaixam.",
  paragrafos: [
    "Os dois materiais seguem o mesmo caminho: do primeiro `print` ao orquestrador. Você lê o capítulo, roda os exemplos, e na hora de firmar a mão abre o desafio daquele assunto. Se travar de verdade, consulta o gabarito daquele item — e reescreve com as suas palavras.",
    "A apostila é o produto desta página, por R$ 37,00. No checkout, aparece o convite para levar também os 100+ desafios por mais R$ 7,00. É o mesmo material que, sozinho na loja, custa R$ 17,00. Os desafios já chegam marcados no checkout; se quiser só a apostila, é só desmarcar.",
    "Os dois exigem a mesma base: um computador, Python 3.11 ou mais novo, e um editor de texto. O primeiro capítulo da apostila e o manual dos desafios explicam a instalação.",
  ],
  passos: ["Capítulo da apostila", "Arquivo em suas-respostas/", "validar.py"],
  cta: "Quero a apostila — e ver os desafios por R$ 7",
  apoio:
    "Os 122 desafios já vêm marcados no checkout por mais R$ 7,00 (dá para desmarcar). Pagamento por PIX ou cartão. O acesso é liberado na hora, depois da confirmação.",
} as const;

export const autor = {
  titulo: "Quem escreveu isso",
  paragrafos: [
    "Eu sou o Vítor H. Cesar, desenvolvedor full stack. Fui front-end lead na Astrofy, uma plataforma de automação de vendas e de canais premium no Telegram. Fora isso, construo produtos como o Raytickets e o Shorts10x, e estou no 8º período de Ciência da Computação.",
    "Escrevi a apostila e os desafios do jeito que eu gostaria de ter estudado: em ordem, com exemplo que roda, com projeto que se pode abrir no computador, e com prática que não deixa dúvida se o código passou ou não.",
  ],
  suporte: "Se precisar de suporte depois da compra, o canal é o Instagram",
  assinatura: "Vítor H. Cesar · Desenvolvedor Full Stack",
} as const;

export const depoimentosSecao = {
  titulo: "Quem já está estudando com o material",
} as const;

export const oferta = {
  titulo: "O que você leva hoje",
  apostilaNome: "Aprenda Python de UMA VEZ POR TODAS",
  de: "R$ 69,90",
  por: "R$ 37,00",
  bumpIntro: "No checkout, já vem marcado junto (dá para desmarcar):",
  bumpNome: "100+ desafios de Python para ficar AVANÇADO",
  bumpPreco: "R$ 7,00",
  bumpNota: "o mesmo material custa R$ 17,00 se for comprado sozinho",
  total: "Se levar os dois, o total fica em **R$ 44,00**.",
  entrega:
    "Você recebe os arquivos na conta, depois da confirmação do pagamento — apostila em PDF com a pasta de códigos; desafios em PDF (enunciados, gabarito e manual) com a pasta `suas-respostas/` e o validador.",
  pagamento: "Pagamento seguro, por PIX ou cartão. Acesso liberado na hora após o pagamento.",
  cta: "Ir para o checkout por R$ 37",
  apoio: "Os 122 desafios aparecem no checkout por mais R$ 7,00, para você marcar se quiser.",
  selos: ["Pagamento seguro", "Acesso na hora", "PIX ou cartão"],
} as const;

export const ctaFinal = {
  titulo: "Se faz sentido para você, o próximo passo é o checkout.",
  texto:
    "A apostila por R$ 37,00 — de R$ 69,90. No pagamento, os 122 desafios já vêm junto por mais R$ 7,00 — desmarque se quiser só a apostila. Você lê, escreve, confere. Do primeiro `print` ao projeto final.",
  cta: "Começar agora no checkout",
  apoio:
    "Pagamento seguro, por PIX ou cartão. Acesso liberado na hora após o pagamento. Suporte no Instagram",
} as const;
