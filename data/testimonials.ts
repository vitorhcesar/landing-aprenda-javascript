export type Testimonial = {
  name: string;
  context?: string;
  text: string;
  /** Caminho em /public, por exemplo "/testimonials/photo.jpg". */
  photo?: string;
  /** Link da origem do recado, se houver. */
  link?: string;
};

/** Depoimentos reais. Com a lista vazia, a seção não aparece. */
export const testimonials: Testimonial[] = [
  {
    name: "Carlos",
    text: "Boa tarde Vitor, cara antes do PDF eu ficava perdido sobre o que estudar e como praticar..o PDF me ajudou e ajuda muito, me dá um norte como estudar e ajuda a praticar todo dia, muito bom parabéns irmão!!",
  },
  {
    name: "Juan",
    text: "Cara, esse PDF é muito bom e muito completo. Pra quem precisa de exercícios pra treinar, é perfeito. Começa do básico mesmo e vai evoluindo até uns mais avançados no final. Tudo bem explicadinho. Ainda bem que eu comprei!",
  },
  {
    name: "Cláudio",
    text: "Obrigado pela transparência e pela seriedade! Fiz a compra no Pix e foi tudo certinho, dá pra confiar. Parabéns!",
  },
];