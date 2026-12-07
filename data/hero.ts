import { PRICE_SHORT } from "./product";

export const hero = {
  eyebrow: "apostila em PDF",
  words: [
    { text: "Aprenda" },
    { text: "JavaScript" },
    { text: "de" },
    { text: "uma", highlight: true },
    { text: "vez", highlight: true },
    { text: "por", highlight: true },
    { text: "todas", highlight: true },
  ],
  subtitle:
    "446 páginas, do primeiro console.log ao Node.js e a um projeto final full stack. Você lê o capítulo e roda o exemplo no seu computador.",
  cta: `Quero a apostila por ${PRICE_SHORT}`,
  priceNote: "446 páginas em PDF",
  anchor: "Ver o que tem dentro",
} as const;

export const marquee = [
  "console.log",
  "let e const",
  "if, switch e ??",
  "for...of",
  "arrays e objetos",
  "Map e Set",
  "funções e arrow functions",
  "closures",
  "this, call e bind",
  "protótipos",
  "classes",
  "módulos ESM",
  "event loop",
  "Promises",
  "async/await",
  "Proxy e Reflect",
  "DOM e eventos",
  "fetch e JSON",
  "Node.js",
  "streams",
  "Express",
  "API REST",
  "node:test",
  "TypeScript (ponte)",
  "painel full stack (projeto final)",
] as const;

export const codeRain = [
  "const nome = 'Ana';",
  "let total = 0;",
  "const dobro = (n) => n * 2;",
  "await fetch(url)",
  "async function main()",
  "class Pedido {}",
  "export default app;",
  "arr.map((x) => x * 2)",
  "new Promise((ok) => ok())",
  "import fs from 'node:fs';",
  "try { } catch (erro) { }",
  "console.log(`Olá, ${nome}`)",
] as const;
