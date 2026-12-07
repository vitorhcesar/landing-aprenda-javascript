import Image from "next/image";
import workbookBox from "@/assets/images/workbook-box.webp";

const sizes = { sm: 200, md: 280 } as const;

export function ProductBox({ size = "md" }: { size?: keyof typeof sizes }) {
  return (
    <div className="flex items-end justify-center">
      <Image
        src={workbookBox}
        alt="Caixa da apostila Aprenda JavaScript de uma vez por todas"
        width={sizes[size]}
        quality={100}
        className={size === "sm" ? "h-auto w-full max-w-[200px]" : "h-auto w-full max-w-[280px]"}
        sizes={`${sizes[size]}px`}
      />
    </div>
  );
}
