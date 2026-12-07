import Image from "next/image";
import { Fragment, type CSSProperties } from "react";
import workbookBox from "@/assets/images/workbook-box.webp";
import { CtaLink } from "@/components/cta-link";
import { PriceOffer } from "@/components/price-offer";
import { HeroEffects } from "@/components/hero/hero-effects";
import { codeRain, hero, marquee } from "@/data/hero";
import { fanPages } from "@/data/pages";
import "./hero.css";

const columns = [2, 8, 15, 21, 28, 34, 41, 47, 53, 59, 66, 72, 78, 84, 90, 95];

const workbookSizes =
  "(max-width: 600px) calc(0.68 * (100vw - 36px)), (max-width: 1024px) calc(0.56 * min(640px, 100vw - 96px)), (max-width: 1440px) 370px, (max-width: 1920px) 520px, 600px";

export function Hero() {
  const highlighted = hero.words.filter((word) => "highlight" in word && word.highlight);
  const plain = hero.words.filter((word) => !("highlight" in word && word.highlight));
  // "de" fica na segunda linha, junto do destaque; a primeira linha leva o resto.
  const lead = plain.slice(0, -1);
  const link = plain.slice(-1);

  return (
    <section className="hero" id="top" data-section="hero" aria-label="Aprenda JavaScript de uma vez por todas">
      <HeroEffects />
      <div className="mesh" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="rain" aria-hidden="true">
        {columns.map((left, index) => (
          <span
            key={left}
            style={
              {
                left: `${left}%`,
                "--dur": `${16 + (index % 6) * 2.5}s`,
                "--delay": `${-index * 1.4}s`,
              } as CSSProperties
            }
          >
            {codeRain[index % codeRain.length]}
          </span>
        ))}
      </div>
      <div className="grid-bg" aria-hidden="true" />
      <div className="spot" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />

      <header className="site-header">
        <strong>Vítor H. Cesar</strong>
        <em>·</em>
        <span>Desenvolvedor Full Stack</span>
      </header>

      <div className="wrap">
        <div className="copy">
          <p className="eyebrow">
            <span className="dot" aria-hidden="true" />
            {hero.eyebrow}
          </p>
          <h1>
            <span className="l1">
              {lead.map((word, index) => (
                <Fragment key={word.text}>
                  <span className="w">{word.text}</span>
                  {index < lead.length - 1 ? " " : null}
                </Fragment>
              ))}
            </span>
            <br />
            <span className="l2">
              {link.map((word) => (
                <span className="w" key={word.text}>
                  {word.text}
                </span>
              ))}{" "}
              <span className="hl">
                {highlighted.map((word, index) => (
                  <Fragment key={word.text}>
                    <span className="w">{word.text}</span>
                    {index < highlighted.length - 1 ? " " : null}
                  </Fragment>
                ))}
              </span>
            </span>
          </h1>
          <p className="sub">{hero.subtitle}</p>
          <div className="cta-row">
            <CtaLink location="hero" discountBadge>
              {hero.cta}
            </CtaLink>
            <p className="price">
              <PriceOffer size="sm" suffix={<span> · {hero.priceNote}</span>} />
            </p>
            <a className="scroll-link" href="#workbook">
              {hero.anchor} ↓
            </a>
          </div>
        </div>

        <div className="stage">
          <div className="tilt">
            <div className="halo" aria-hidden="true" />
            <div className="layer fan" aria-hidden="true">
              {fanPages.map((page, index) => (
                <span
                  key={page.image.src}
                  className="fan-page"
                  style={
                    {
                      "--k": index,
                      "--r": page.r,
                      "--tx": page.tx,
                      "--ty": page.ty,
                    } as CSSProperties
                  }
                >
                  <Image src={page.image} alt="" sizes="240px" />
                </span>
              ))}
            </div>
            <div className="layer product">
              <div>
                <div className="float">
                  <Image
                    src={workbookBox}
                    alt="Capa da apostila Aprenda JavaScript de UMA VEZ POR TODAS"
                    priority
                    fetchPriority="high"
                    quality={100}
                    sizes={workbookSizes}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="track">
          {[...marquee, ...marquee].map((topic, index) => (
            <span key={`${topic}-${index}`}>{topic}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
