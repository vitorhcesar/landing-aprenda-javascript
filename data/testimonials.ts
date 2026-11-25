export type Testimonial = {
  name: string;
  context?: string;
  text: string;
  /** Caminho em /public, por exemplo "/testimonials/photo.jpg". */
  photo?: string;
  /** Link da origem do recado, se houver. */
  link?: string;
};

/**
 * Depoimentos reais, editados aqui. Com a lista vazia, a seção não aparece.
 */
export const testimonials: Testimonial[] = [];
