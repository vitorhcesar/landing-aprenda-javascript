import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/data/site";

export const faq = [
  {
    pergunta: "Preciso já saber programar?",
    resposta:
      "Não. A apostila começa na instalação e no primeiro `print`. Se você já programa, acelera e usa os capítulos avançados.",
  },
  {
    pergunta: "Isso é um curso em vídeo?",
    resposta:
      "Não. É um livro em PDF, com os códigos para rodar. Você estuda no seu computador, no seu ritmo.",
  },
  {
    pergunta: "O que vem na apostila?",
    resposta:
      "O PDF com 351 páginas, 24 capítulos e 4 projetos, mais a pasta com os códigos dos exemplos. Por R$ 37,00.",
  },
  {
    pergunta: "O que eu preciso ter no computador?",
    resposta:
      "Windows, macOS ou Linux, Python 3.11 ou mais novo, e um editor de texto. O capítulo 1 mostra a instalação. Os exemplos rodam offline, só com a biblioteca padrão.",
  },
  {
    pergunta: "Tem certificado ou prazo para terminar?",
    resposta: "Não tem certificado. O prazo é seu. O acesso fica no arquivo que você baixa.",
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
