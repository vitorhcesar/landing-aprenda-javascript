import { GuaranteeNote } from "@/components/guarantee-note";
import { ProductBox } from "@/components/product-box";
import { CtaLink } from "@/components/cta-link";
import { Copy, Rich } from "@/components/rich-text";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { PriceOffer } from "@/components/price-offer";
import { offer } from "@/data/content";

function Check() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-ok">
      <circle cx="10" cy="10" r="9" fill="currentColor" fillOpacity="0.16" />
      <path
        d="M6 10.3 8.7 13 14.2 7.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Offer() {
  return (
    <Section id="offer" name="offer" title={offer.title} className="bg-[#101c34]">
      <div className="grid items-center gap-8 md:grid-cols-[220px_minmax(0,1fr)]">
        <Reveal>
          <ProductBox />
        </Reveal>
        <Reveal>
          <div className="price-frame">
            <div className="price-spin" aria-hidden="true" />
            <div className="price-body space-y-5 p-6 md:p-8">
              <div>
                <h3 className="text-2xl font-extrabold">{offer.name}</h3>
                <p className="mt-2">
                  <PriceOffer size="lg" />
                </p>
              </div>
              <ul className="space-y-3">
                {offer.items.map((item) => (
                  <li key={item} className="flex gap-3 text-[16px] leading-relaxed text-soft">
                    <Check />
                    <span>
                      <Rich text={item} />
                    </span>
                  </li>
                ))}
              </ul>
              <div className="space-y-3">
                <Copy text={offer.delivery} />
                <Copy text={offer.payment} />
              </div>
              <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                <CtaLink location="price" discountBadge>
                  {offer.cta}
                </CtaLink>
                <GuaranteeNote />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
