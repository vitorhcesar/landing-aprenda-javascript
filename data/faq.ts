import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/data/site";

export const faq = [
  {
    pergunta: "Preciso já saber programar?",
    resposta:
      "Não. A apostila e os desafios começam na instalação e no primeiro `print`. Se você já programa, acelera e usa os capítulos avançados e a parte 2 dos desafios, a partir do 103.",
  },
  {
    pergunta: "Isso é um curso em vídeo?",
    resposta:
      "Não. É um livro em PDF, com os códigos para rodar, e 122 desafios com gabarito e corretor automático. Você estuda no seu computador, no seu ritmo.",
  },
  {
    pergunta: "Qual a diferença entre a apostila e os desafios?",
    resposta:
      "A apostila ensina, com explicação, exemplos e projetos. Os desafios cobram: você escreve, o validador confere, e o gabarito fica para depois da tentativa. Os dois vão do zero ao orquestrador.",
  },
  {
    pergunta: "O que vem no combo?",
    resposta: "A apostila em PDF e os 122 desafios, por R$ 44,00.",
  },
  {
    pergunta: "O que eu preciso ter no computador?",
    resposta:
      "Windows, macOS ou Linux, Python 3.11 ou mais novo, e um editor de texto. O capítulo 1 e o manual dos desafios mostram a instalação. Os exemplos rodam offline, só com a biblioteca padrão.",
  },
  {
    pergunta: "Tem certificado ou prazo para terminar?",
    resposta:
      "Não tem certificado. O material dos desafios sugere cerca de 26 semanas, e o prazo é seu. O acesso fica no arquivo que você baixa.",
  },
  {
    pergunta: "Como eu recebo depois de pagar?",
    resposta: "O pagamento é por PIX ou cartão. Depois da confirmação, o acesso é liberado na hora na sua conta, para download.",
  },
  {
    pergunta: "E se eu tiver dúvida?",
    resposta: `O suporte é pelo Instagram [${INSTAGRAM_HANDLE}](${INSTAGRAM_URL}).`,
  },
] as const;
