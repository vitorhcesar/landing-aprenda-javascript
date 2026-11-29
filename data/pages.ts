import chapter1 from "@/assets/images/pages/chapter-1.webp";
import classes from "@/assets/images/pages/classes.webp";
import caution from "@/assets/images/pages/caution.webp";
import concurrency from "@/assets/images/pages/concurrency.webp";
import contents from "@/assets/images/pages/contents.webp";
import cover from "@/assets/images/pages/cover.webp";
import demo from "@/assets/images/pages/demo.webp";
import docs from "@/assets/images/pages/docs.webp";
import errors from "@/assets/images/pages/errors.webp";
import exceptions from "@/assets/images/pages/exceptions.webp";
import functions from "@/assets/images/pages/functions.webp";
import ifElif from "@/assets/images/pages/if-elif.webp";
import lists from "@/assets/images/pages/lists.webp";
import orchestrator from "@/assets/images/pages/orchestrator.webp";
import regex from "@/assets/images/pages/regex.webp";
import sets from "@/assets/images/pages/sets.webp";
import tests from "@/assets/images/pages/tests.webp";
import valuesPrint from "@/assets/images/pages/values-print.webp";
import whileLoop from "@/assets/images/pages/while-loop.webp";
import type { StaticImageData } from "next/image";

export type WorkbookPage = {
  image: StaticImageData;
  alt: string;
  caption: string;
};

export const workbookPages: WorkbookPage[] = [
  {
    image: cover,
    alt: "Capa da apostila Aprenda Python de UMA VEZ POR TODAS",
    caption: "Capa",
  },
  {
    image: contents,
    alt: "Sumário da apostila, com as Partes I e II",
    caption: "Sumário",
  },
  {
    image: chapter1,
    alt: "Capítulo 1 da apostila, Instalar e rodar o Python, com quadro Conceito",
    caption: "Capítulo 1",
  },
  {
    image: caution,
    alt: "Página de instalação no Windows com o quadro Cuidado",
    caption: "Quadro Cuidado",
  },
  {
    image: classes,
    alt: "Capítulo de classes e objetos da apostila",
    caption: "Classes e objetos",
  },
  {
    image: concurrency,
    alt: "Página sobre concorrência com o quadro Conceito do GIL",
    caption: "Concorrência",
  },
  {
    image: orchestrator,
    alt: "Código do orquestrador de etapas no projeto final",
    caption: "Orquestrador",
  },
  {
    image: demo,
    alt: "Demonstração da saída do orquestrador no terminal",
    caption: "Demonstração",
  },
  {
    image: errors,
    alt: "Apêndice com o guia de mensagens de erro",
    caption: "Guia de erros",
  },
  {
    image: valuesPrint,
    alt: "Página 22 da apostila, Valores e variáveis, com exemplos de print e a saída no terminal",
    caption: "Valores e print",
  },
  {
    image: ifElif,
    alt: "Página 42 da apostila, Decisões com if, com o exemplo de conceito e a cadeia de elif",
    caption: "if, elif e else",
  },
  {
    image: whileLoop,
    alt: "Página 51 da apostila, Repetição com while, com o exemplo de compras",
    caption: "Repetição com while",
  },
  {
    image: lists,
    alt: "Página 71 da apostila, Listas, com exemplos de alteração de itens no REPL",
    caption: "Listas",
  },
  {
    image: sets,
    alt: "Página 83 da apostila, Tuplas, conjuntos e dicionários, com exemplos de conjuntos no REPL",
    caption: "Conjuntos",
  },
  {
    image: functions,
    alt: "Página 94 da apostila, Funções, com a explicação de def, parâmetro e return",
    caption: "Funções",
  },
  {
    image: exceptions,
    alt: "Página 111 da apostila, Erros e exceções, com o exemplo de try e except",
    caption: "Erros e exceções",
  },
  {
    image: regex,
    alt: "Página 197 da apostila, Expressões regulares, com a tabela de padrões",
    caption: "Expressões regulares",
  },
  {
    image: tests,
    alt: "Página 222 da apostila, Testes automatizados, com a classe unittest e a saída do terminal",
    caption: "Testes com unittest",
  },
  {
    image: docs,
    alt: "Apêndice com documentação oficial e mapa de versões",
    caption: "Documentação e versões",
  },
];

export const fanPages = [
  { image: contents, r: "-16deg", tx: "-38%", ty: "4%" },
  { image: chapter1, r: "-6deg", tx: "-12%", ty: "-2%" },
  { image: classes, r: "5deg", tx: "14%", ty: "-3%" },
  { image: orchestrator, r: "15deg", tx: "40%", ty: "3%" },
] as const;
