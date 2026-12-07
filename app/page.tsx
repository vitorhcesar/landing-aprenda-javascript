import { Benefits } from "@/components/benefits";
import { Hero } from "@/components/hero/hero";
import { Workbook } from "@/components/sections/workbook";
import { Author } from "@/components/sections/author";
import { StudyMethod } from "@/components/sections/study-method";
import { CtaFinal } from "@/components/sections/cta-final";
import { Testimonials } from "@/components/sections/testimonials";
import { Pain } from "@/components/sections/pain";
import { Faq } from "@/components/sections/faq";
import { Guarantee } from "@/components/sections/guarantee";
import { Offer } from "@/components/sections/offer";
import { Audience } from "@/components/sections/audience";
import { CHECKOUT_URL, SITE_DESCRIPTION } from "@/data/site";
import { PRICE_VALUE, PRODUCT_NAME } from "@/data/product";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: PRODUCT_NAME,
  description: SITE_DESCRIPTION,
  inLanguage: "pt-BR",
  brand: {
    "@type": "Person",
    name: "Vítor H. Cesar",
  },
  // Sem preço definido em data/product.ts, a oferta fica fora do JSON-LD.
  ...(PRICE_VALUE > 0
    ? {
        offers: {
          "@type": "Offer",
          price: PRICE_VALUE.toFixed(2),
          priceCurrency: "BRL",
          availability: "https://schema.org/InStock",
          url: CHECKOUT_URL,
        },
      }
    : {}),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Benefits />
      <Pain />
      <Workbook />
      <StudyMethod />
      <Author />
      <Testimonials />
      <Audience />
      <Offer />
      <Guarantee />
      <Faq />
      <CtaFinal />
    </>
  );
}
