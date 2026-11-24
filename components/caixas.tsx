import Image from "next/image";
import caixaApostila from "@/assets/images/caixa-apostila.webp";

const tamanhos = { sm: 200, md: 280 } as const;

export function Caixas({ tamanho = "md" }: { tamanho?: keyof typeof tamanhos }) {
  return (
    <div className="flex items-end justify-center">
      <Image
        src={caixaApostila}
        alt="Caixa da apostila Aprenda Python de uma vez por todas"
        width={tamanhos[tamanho]}
        quality={100}
        className={tamanho === "sm" ? "h-auto w-full max-w-[200px]" : "h-auto w-full max-w-[280px]"}
        sizes={`${tamanhos[tamanho]}px`}
      />
    </div>
  );
}
