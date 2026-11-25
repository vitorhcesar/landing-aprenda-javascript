import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/data/site";

export const faq = [
  {
    pergunta: "Preciso já saber programar?",
    resposta:
      "Não. A apostila começa na instalação do Python e no primeiro print. Se você já programa, pode seguir mais rápido e usar os capítulos avançados.",
  },
  {
    pergunta: "Livro em PDF funciona para quem nunca programou?",
    resposta:
      "Funciona. A apostila começa na instalação e cada capítulo só usa o que você já viu. Você lê, roda o exemplo e vê o resultado na hora.",
  },
  {
    pergunta: "Isso é um curso em vídeo?",
    resposta:
      "Não. É um livro em PDF, com os códigos para você rodar. Você estuda no seu computador, no seu ritmo.",
  },
  {
    pergunta: "O que vem na apostila?",
    resposta:
      "O PDF com 351 páginas, 24 capítulos e 4 projetos, e a pasta com os códigos dos exemplos. Tudo isso por R$ 37.",
  },
  {
    pergunta: "O que eu preciso ter no computador?",
    resposta:
      "Um computador com Windows, macOS ou Linux, o Python 3.11 ou mais novo e um editor de texto. O capítulo 1 mostra a instalação. Os exemplos rodam offline, só com a biblioteca padrão.",
  },
  {
    pergunta: "Tem certificado ou prazo para terminar?",
    resposta: "Não tem certificado. O prazo é o seu. O acesso fica no arquivo que você baixa.",
  },
  {
    pergunta: "Como eu recebo depois de pagar?",
    resposta:
      "O pagamento é por PIX ou cartão. Assim que o pagamento é confirmado, você baixa a apostila e a pasta de códigos na sua conta.",
  },
  {
    pergunta: "E se eu travar em algum ponto?",
    resposta: `Me chama no Instagram [${INSTAGRAM_HANDLE}](${INSTAGRAM_URL}) que eu te ajudo.`,
  },
  {
    pergunta: "E se eu não gostar?",
    resposta: "Você tem 7 dias de garantia. Se não for para você, é só pedir o reembolso.",
  },
] as const;
