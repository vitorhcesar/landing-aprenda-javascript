import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/data/site";

export const faq = [
  {
    pergunta: "Preciso já saber programar?",
    resposta:
      "Não. A apostila começa pela instalação do Python e pelo primeiro `print`. Os desafios também partem do zero. Se você já programa, pode caminhar mais depressa e usar os capítulos avançados e a parte 2 dos desafios (a partir do 103) como o miolo que importa para você.",
  },
  {
    pergunta: "Isso é um curso em vídeo?",
    resposta:
      "Não. É um livro em PDF, com os códigos para rodar, e um pacote de 122 desafios com gabarito e corretor automático. Você estuda no seu computador, no seu ritmo.",
  },
  {
    pergunta: "Qual a diferença entre a apostila e os desafios?",
    resposta:
      "A apostila ensina, com explicação, exemplos e projetos guiados. Os desafios cobram: você escreve o código, valida e só então consulta o gabarito. Os dois seguem o mesmo caminho, do zero ao orquestrador. Nesta página a apostila é o produto; os desafios entram como convite no checkout, por mais R$ 7,00.",
  },
  {
    pergunta: "Sou obrigado a levar os desafios?",
    resposta:
      "Não. Os desafios já vêm marcados no checkout, mas é só desmarcar se quiser só a apostila. A apostila sozinha já inclui os exemplos e os 4 projetos.",
  },
  {
    pergunta: "O que eu preciso ter no computador?",
    resposta:
      "Windows, macOS ou Linux; Python 3.11 ou mais novo; um editor de texto. O primeiro capítulo da apostila e o manual dos desafios mostram a instalação. Os exemplos e os desafios rodam offline, só com a biblioteca padrão.",
  },
  {
    pergunta: "Tem certificado ou prazo para terminar?",
    resposta:
      "Não tem certificado. O material dos desafios sugere cerca de 26 semanas, mas o prazo é seu. O acesso é seu, no arquivo que você baixa.",
  },
  {
    pergunta: "Como eu recebo depois de pagar?",
    resposta:
      "O pagamento é por PIX ou cartão, pelo checkout. Depois da confirmação, o acesso é liberado na hora na sua conta, para download.",
  },
  {
    pergunta: "E se eu tiver dúvida?",
    resposta: `O suporte é pelo Instagram [${INSTAGRAM_HANDLE}](${INSTAGRAM_URL}).`,
  },
] as const;
