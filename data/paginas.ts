import type { StaticImageData } from "next/image";
import capa from "@/assets/images/paginas/capa.webp";
import sumario from "@/assets/images/paginas/sumario.webp";
import cap1 from "@/assets/images/paginas/cap1.webp";
import cuidado from "@/assets/images/paginas/cuidado.webp";
import classes from "@/assets/images/paginas/classes.webp";
import concorrencia from "@/assets/images/paginas/concorrencia.webp";
import orquestrador from "@/assets/images/paginas/orquestrador.webp";
import demo from "@/assets/images/paginas/demo.webp";
import zoom from "@/assets/images/paginas/zoom.webp";
import erros from "@/assets/images/paginas/erros.webp";
import documentacao from "@/assets/images/paginas/documentacao.webp";
import gabarito from "@/assets/images/paginas/gabarito.webp";

export type Pagina = {
  imagem: StaticImageData;
  alt: string;
  legenda: string;
};

export const paginasApostila: Pagina[] = [
  { imagem: capa, alt: "Capa da apostila Aprenda Python de UMA VEZ POR TODAS", legenda: "Capa" },
  { imagem: sumario, alt: "Sumário da apostila, com a Parte I", legenda: "Sumário" },
  {
    imagem: cap1,
    alt: "Capítulo 1 da apostila, Instalar e rodar o Python, com quadro Conceito",
    legenda: "Capítulo 1",
  },
  {
    imagem: cuidado,
    alt: "Página de instalação no Windows com o quadro Cuidado",
    legenda: "Quadro Cuidado",
  },
  {
    imagem: classes,
    alt: "Capítulo de classes e objetos da apostila",
    legenda: "Classes e objetos",
  },
  {
    imagem: concorrencia,
    alt: "Página sobre concorrência com o quadro Conceito do GIL",
    legenda: "Concorrência",
  },
  {
    imagem: orquestrador,
    alt: "Código do orquestrador de etapas no projeto final",
    legenda: "Orquestrador",
  },
  {
    imagem: demo,
    alt: "Demonstração da saída do orquestrador no terminal",
    legenda: "Demonstração",
  },
  {
    imagem: zoom,
    alt: "Detalhe da saída do orquestrador com falhas simuladas",
    legenda: "Saída no terminal",
  },
  {
    imagem: erros,
    alt: "Apêndice com o guia de mensagens de erro",
    legenda: "Guia de erros",
  },
  {
    imagem: documentacao,
    alt: "Apêndice com documentação oficial e mapa de versões",
    legenda: "Documentação e versões",
  },
];

export const paginaGabarito: Pagina = {
  imagem: gabarito,
  alt: "Página do gabarito comentado, com resposta e explicação dos desafios 9 a 12",
  legenda: "Gabarito comentado",
};

export const fanPaginas = [
  { imagem: sumario, r: "-16deg", tx: "-38%", ty: "4%" },
  { imagem: cap1, r: "-6deg", tx: "-12%", ty: "-2%" },
  { imagem: classes, r: "5deg", tx: "14%", ty: "-3%" },
  { imagem: orquestrador, r: "15deg", tx: "40%", ty: "3%" },
] as const;
