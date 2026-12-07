import arrays from "@/assets/images/pages/arrays.webp";
import asyncAwait from "@/assets/images/pages/async-await.webp";
import caution from "@/assets/images/pages/caution.webp";
import chapter1 from "@/assets/images/pages/chapter-1.webp";
import classes from "@/assets/images/pages/classes.webp";
import closures from "@/assets/images/pages/closures.webp";
import contents from "@/assets/images/pages/contents.webp";
import cover from "@/assets/images/pages/cover.webp";
import decisions from "@/assets/images/pages/decisions.webp";
import demo from "@/assets/images/pages/demo.webp";
import docs from "@/assets/images/pages/docs.webp";
import dom from "@/assets/images/pages/dom.webp";
import errors from "@/assets/images/pages/errors.webp";
import eventLoop from "@/assets/images/pages/event-loop.webp";
import express from "@/assets/images/pages/express.webp";
import fetch from "@/assets/images/pages/fetch.webp";
import finalProject from "@/assets/images/pages/final-project.webp";
import functions from "@/assets/images/pages/functions.webp";
import loops from "@/assets/images/pages/loops.webp";
import modernJs from "@/assets/images/pages/modern-js.webp";
import node from "@/assets/images/pages/node.webp";
import objects from "@/assets/images/pages/objects.webp";
import prototypes from "@/assets/images/pages/prototypes.webp";
import proxy from "@/assets/images/pages/proxy.webp";
import tests from "@/assets/images/pages/tests.webp";
import typescript from "@/assets/images/pages/typescript.webp";
import variables from "@/assets/images/pages/variables.webp";
import type { StaticImageData } from "next/image";

export type WorkbookPage = {
  image: StaticImageData;
  alt: string;
  caption: string;
};

// Páginas reais do PDF da 1ª edição (18/11/2026), renderizadas com pdftoppm.
export const workbookPages: WorkbookPage[] = [
  {
    image: cover,
    alt: "Capa da apostila Aprenda JavaScript de UMA VEZ POR TODAS",
    caption: "Capa",
  },
  {
    image: contents,
    alt: "Sumário da apostila, com as primeiras partes e capítulos",
    caption: "Sumário",
  },
  {
    image: chapter1,
    alt: "Página 16 da apostila, Capítulo 1, Instalação e primeiro programa",
    caption: "Capítulo 1",
  },
  {
    image: variables,
    alt: "Página 26 da apostila, Variáveis: dando nome a valores, com let e const e a saída no terminal",
    caption: "Variáveis",
  },
  {
    image: caution,
    alt: "Página 36 da apostila, com o quadro Cuidado sobre contas com dinheiro",
    caption: "Quadro Cuidado",
  },
  {
    image: decisions,
    alt: "Página 44 da apostila, Decisões com if e o quadro Cuidado",
    caption: "Decisões",
  },
  {
    image: loops,
    alt: "Página 52 da apostila, Repetição com while e for",
    caption: "Repetição",
  },
  {
    image: arrays,
    alt: "Página 68 da apostila, Arrays e seus métodos",
    caption: "Arrays",
  },
  {
    image: objects,
    alt: "Página 79 da apostila, Objetos, Map, Set e JSON",
    caption: "Objetos, Map e Set",
  },
  {
    image: functions,
    alt: "Página 91 da apostila, Funções",
    caption: "Funções",
  },
  {
    image: closures,
    alt: "Página 103 da apostila, Escopo, hoisting, TDZ e closures",
    caption: "Closures",
  },
  {
    image: prototypes,
    alt: "Página 137 da apostila, Protótipos, herança e descritores",
    caption: "Protótipos",
  },
  {
    image: classes,
    alt: "Página 149 da apostila, Classes",
    caption: "Classes",
  },
  {
    image: eventLoop,
    alt: "Página 173 da apostila, O event loop",
    caption: "Event loop",
  },
  {
    image: asyncAwait,
    alt: "Página 193 da apostila, async/await e padrões assíncronos",
    caption: "async/await",
  },
  {
    image: proxy,
    alt: "Página 215 da apostila, Metaprogramação com Proxy e Reflect",
    caption: "Proxy e Reflect",
  },
  {
    image: modernJs,
    alt: "Página 259 da apostila, JavaScript moderno do ES2020 ao ES2026",
    caption: "JavaScript moderno",
  },
  {
    image: dom,
    alt: "Página 269 da apostila, O DOM: lendo e modificando a página",
    caption: "O DOM",
  },
  {
    image: fetch,
    alt: "Página 293 da apostila, HTTP, fetch, JSON e armazenamento no navegador",
    caption: "fetch e HTTP",
  },
  {
    image: node,
    alt: "Página 304 da apostila, O que é o Node.js",
    caption: "Node.js",
  },
  {
    image: express,
    alt: "Página 349 da apostila, Servidor HTTP nativo e Express",
    caption: "HTTP e Express",
  },
  {
    image: tests,
    alt: "Página 380 da apostila, Testes automatizados com node:test e depuração",
    caption: "Testes",
  },
  {
    image: typescript,
    alt: "Página 401 da apostila, Uma ponte para o TypeScript",
    caption: "Ponte para o TypeScript",
  },
  {
    image: finalProject,
    alt: "Página 427 da apostila, Projeto final: painel de estoque full stack",
    caption: "Projeto final",
  },
  {
    image: demo,
    alt: "Página 437 da apostila, testes do painel de estoque passando no terminal",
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
  { image: eventLoop, r: "5deg", tx: "14%", ty: "-3%" },
  { image: finalProject, r: "15deg", tx: "40%", ty: "3%" },
] as const;
