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
      <Benefits />
      <Audience />
      <Pain />
      <Workbook />
      <StudyMethod />
      <Author />
      <Testimonials />
      <Offer />
      <Guarantee />
      <Faq />
      <CtaFinal />
    </>
  );
}
