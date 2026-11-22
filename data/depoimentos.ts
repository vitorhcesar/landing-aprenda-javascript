export type Depoimento = {
  nome: string;
  contexto?: string;
  texto: string;
  /** Caminho em /public, por exemplo "/depoimentos/foto.jpg". */
  foto?: string;
  /** Link da origem do recado, se houver. */
  link?: string;
};

/**
 * Depoimentos reais, editados aqui. Com a lista vazia, a seção não aparece.
 */
export const depoimentos: Depoimento[] = [];
