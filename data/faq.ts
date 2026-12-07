import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "./site";
import { PRICE_SHORT } from "./product";

export const faq = [
  {
    question: "Preciso já saber programar?",
    answer:
      "Não. A apostila começa na instalação do Node.js e no primeiro `console.log`. Se você já programa, pode seguir mais rápido e ir para os capítulos avançados.",
  },
  {
    question: "Livro em PDF funciona para quem nunca programou?",
    answer:
      "Funciona. A apostila começa na instalação e cada capítulo só usa o que você já viu. Você lê, roda o exemplo e vê o resultado na hora.",
  },
  {
    question: "Isso é um curso em vídeo?",
    answer:
      "Não. É um livro em PDF, com os códigos para você rodar. Você estuda no seu computador, no seu ritmo.",
  },
  {
    question: "Tem front-end e back-end?",
    answer:
      "Tem. A Parte VIII é JavaScript no navegador (DOM, eventos, `fetch` e armazenamento) e a Parte IX é Node.js (arquivos, streams, servidor HTTP, Express e uma API REST). O projeto final junta os dois num painel full stack.",
  },
  {
    question: "O que vem na apostila?",
    answer: `O PDF com 446 páginas, 41 capítulos e 4 projetos, e a pasta com os códigos dos exemplos. Tudo isso por ${PRICE_SHORT}.`,
  },
  {
    question: "O que eu preciso ter no computador?",
    answer:
      "Um computador com Windows, macOS ou Linux, o Node.js 24 ou mais novo, um navegador atual (Chrome, Edge, Firefox ou Safari) e um editor de texto. O capítulo 1 mostra a instalação. Internet só para instalar as ferramentas e para um `npm install` no capítulo de Express.",
  },
  {
    question: "Tem certificado ou prazo para terminar?",
    answer: "Não tem certificado. O prazo é o seu. O acesso fica no arquivo que você baixa.",
  },
  {
    question: "Como eu recebo depois de pagar?",
    answer:
      "O pagamento é por PIX ou cartão. Assim que o pagamento é confirmado, você baixa a apostila e a pasta de códigos na sua conta.",
  },
  {
    question: "E se eu travar em algum ponto?",
    answer: `Me chama no Instagram [${INSTAGRAM_HANDLE}](${INSTAGRAM_URL}) que eu te ajudo.`,
  },
  {
    question: "E se eu não gostar?",
    answer: "Você tem 7 dias de garantia. Se não for para você, é só pedir o reembolso.",
  },
] as const;
