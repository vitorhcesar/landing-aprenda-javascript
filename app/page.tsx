import { Beneficios } from "@/components/beneficios";
import { Hero } from "@/components/hero/hero";
import { Apostila } from "@/components/sections/apostila";
import { Autor } from "@/components/sections/autor";
import { Combinacao } from "@/components/sections/combinacao";
import { CtaFinal } from "@/components/sections/cta-final";
import { Depoimentos } from "@/components/sections/depoimentos";
import { Dor } from "@/components/sections/dor";
import { Faq } from "@/components/sections/faq";
import { Garantia } from "@/components/sections/garantia";
import { Oferta } from "@/components/sections/oferta";
import { ParaQuem } from "@/components/sections/para-quem";
import { CHECKOUT_URL, SITE_DESCRIPTION } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Aprenda Python de UMA VEZ POR TODAS",
  description: SITE_DESCRIPTION,
  inLanguage: "pt-BR",
  brand: {
    "@type": "Person",
    name: "Vítor H. Cesar",
  },
  offers: {
    "@type": "Offer",
    price: "37.00",
    priceCurrency: "BRL",
    availability: "https://schema.org/InStock",
    url: CHECKOUT_URL,
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Beneficios />
      <ParaQuem />
      <Dor />
      <Apostila />
      <Combinacao />
      <Autor />
      <Depoimentos />
      <Oferta />
      <Garantia />
      <Faq />
      <CtaFinal />
    </>
  );
}
