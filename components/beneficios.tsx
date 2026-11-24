import { beneficios } from "@/data/conteudo";

export function Beneficios() {
  return (
    <section data-secao="beneficios" className="border-y border-accent/15 bg-[#101c34] px-5 py-8 sm:px-8" aria-label="O que a apostila inclui">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-3 md:grid-cols-4">
        {beneficios.map((item) => (
          <li key={item.legenda} className="rounded-2xl border border-accent/20 bg-ink px-4 py-4">
            <p className="text-3xl font-extrabold tracking-[-0.04em] text-cta">{item.numero}</p>
            <p className="mt-1 text-sm font-semibold leading-snug text-soft">{item.legenda}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
