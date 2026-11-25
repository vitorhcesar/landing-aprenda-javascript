import chapter1 from "@/assets/images/pages/chapter-1.webp";
import classes from "@/assets/images/pages/classes.webp";
import caution from "@/assets/images/pages/caution.webp";
import concurrency from "@/assets/images/pages/concurrency.webp";
import contents from "@/assets/images/pages/contents.webp";
import cover from "@/assets/images/pages/cover.webp";
import demo from "@/assets/images/pages/demo.webp";
import docs from "@/assets/images/pages/docs.webp";
import errors from "@/assets/images/pages/errors.webp";
import orchestrator from "@/assets/images/pages/orchestrator.webp";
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
    alt: "Sumário da apostila, com a Parte I",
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
