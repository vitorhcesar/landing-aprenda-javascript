import { Copy } from "@/components/rich-text";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { TerminalDor } from "@/components/terminal-dor";
import { dor } from "@/data/conteudo";

export function Dor() {
  return (
    <Section id="dor" title={dor.titulo} className="bg-[#101c34]">
      <Reveal>
        <div className="max-w-3xl space-y-4">
          {dor.paragrafos.map((paragrafo) => (
            <Copy key={paragrafo} text={paragrafo} />
          ))}
        </div>
      </Reveal>
      <div className="grid items-stretch gap-4 md:grid-cols-2">
        <div
          className="flex min-h-[220px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0a1222] opacity-60 saturate-50"
          aria-hidden="true"
        >
          <div className="flex flex-1 items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-white/10">
              <span className="ml-1 border-y-[10px] border-l-[16px] border-y-transparent border-l-white/80" />
            </span>
          </div>
          <div className="flex items-center gap-3 px-4 py-3">
            <span className="border-y-[5px] border-l-[8px] border-y-transparent border-l-white/70" />
            <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
              <span className="absolute inset-y-0 left-0 w-[34%] rounded-full bg-white/55" />
            </span>
          </div>
        </div>
        <TerminalDor />
      </div>
    </Section>
  );
}
