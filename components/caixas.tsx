import Image from "next/image";
import caixaApostila from "@/assets/images/caixa-apostila.webp";
import caixaDesafios from "@/assets/images/caixa-desafios.webp";

const tamanhos = {
  sm: "(max-width: 640px) 42vw, 180px",
  md: "(max-width: 640px) 70vw, 280px",
} as const;

export function Caixas({ tamanho = "md" }: { tamanho?: keyof typeof tamanhos }) {
  const width = tamanho === "sm" ? "w-[42%] max-w-[180px]" : "w-[46%] max-w-[280px]";
  return (
    <div className="flex items-end justify-center gap-2 sm:gap-4">
      <Image
        src={caixaApostila}
        alt="Caixa da apostila Aprenda Python de UMA VEZ POR TODAS"
        quality={100}
        sizes={tamanhos[tamanho]}
        className={`${width} h-auto`}
      />
      <Image
        src={caixaDesafios}
        alt="Caixa dos 100+ desafios de Python"
        quality={100}
        sizes={tamanhos[tamanho]}
        className={`${width} h-auto`}
      />
    </div>
  );
}
