import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { depoimentosSecao } from "@/data/conteudo";
import { depoimentos } from "@/data/depoimentos";

export function Depoimentos() {
  if (depoimentos.length === 0) return null;

  return (
    <Section id="depoimentos" title={depoimentosSecao.titulo} className="bg-ink">
      <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {depoimentos.map((item) => (
          <li key={`${item.nome}-${item.texto.slice(0, 24)}`}>
            <Reveal className="h-full">
              <article className="flex h-full flex-col gap-4 rounded-3xl border border-accent/20 bg-navy/80 p-6">
                <p className="text-[16px] leading-relaxed text-soft">{item.texto}</p>
                <div className="mt-auto flex items-center gap-3">
                  {item.foto ? (
                    <Image
                      src={item.foto}
                      alt=""
                      width={48}
                      height={48}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                  ) : null}
                  <div>
                    {item.link ? (
                      <a
                        href={item.link}
                        className="font-extrabold text-white underline decoration-accent/40 underline-offset-4"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.nome}
                      </a>
                    ) : (
                      <p className="font-extrabold">{item.nome}</p>
                    )}
                    {item.contexto ? <p className="text-sm text-soft/80">{item.contexto}</p> : null}
                  </div>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
