import Image from "next/image";
import { Fragment, type CSSProperties } from "react";
import caixaApostila from "@/assets/images/caixa-apostila.webp";
import caixaDesafios from "@/assets/images/caixa-desafios.webp";
import { CtaLink } from "@/components/cta-link";
import { HeroEffects } from "@/components/hero/hero-effects";
import { Terminal } from "@/components/hero/terminal";
import { chuva, hero, marquee } from "@/data/hero";
import { fanPaginas } from "@/data/paginas";
import "./hero.css";

const colunas = [2, 8, 15, 21, 28, 34, 41, 47, 53, 59, 66, 72, 78, 84, 90, 95];

const sizesApostila =
  "(max-width: 600px) calc(0.5515 * (100vw - 36px)), (max-width: 1024px) calc(0.5515 * min(640px, 100vw - 96px)), (max-width: 1440px) 346px, (max-width: 1920px) 480px, 560px";
const sizesDesafios =
  "(max-width: 600px) calc(0.429 * (100vw - 36px)), (max-width: 1024px) calc(0.419 * min(640px, 100vw - 96px)), (max-width: 1440px) 264px, (max-width: 1920px) 365px, 430px";

export function Hero() {
  const destaque = hero.palavras.filter((palavra) => "destaque" in palavra && palavra.destaque);
  const comuns = hero.palavras.filter((palavra) => !("destaque" in palavra && palavra.destaque));

  return (
    <section className="hero" id="topo" data-secao="hero" aria-label="Aprenda Python de uma vez por todas">
      <HeroEffects />
      <div className="mesh" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="rain" aria-hidden="true">
        {colunas.map((left, index) => (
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
            {chuva[index % chuva.length]}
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
          <p className="eyebrow fade-in" style={{ animationDelay: "0.05s" }}>
            <span className="dot" aria-hidden="true" />
            {hero.eyebrow}
          </p>
          <h1>
            {comuns.map((palavra, index) => (
              <Fragment key={palavra.texto}>
                <span className="w" style={{ "--i": index } as CSSProperties}>
                  {palavra.texto}
                </span>
                {index < comuns.length - 1 ? " " : null}
              </Fragment>
            ))}
            <br />
            <span className="hl">
              {destaque.map((palavra, index) => (
                <Fragment key={palavra.texto}>
                  <span className="w" style={{ "--i": index + comuns.length } as CSSProperties}>
                    {palavra.texto}
                  </span>
                  {index < destaque.length - 1 ? " " : null}
                </Fragment>
              ))}
            </span>
          </h1>
          <p className="sub fade-in" style={{ animationDelay: "1.05s" }}>
            {hero.subtitulo}
          </p>
          <div className="cta-row fade-in" style={{ animationDelay: "1.25s" }}>
            <CtaLink local="hero">{hero.cta}</CtaLink>
            <p className="price">
              <b>{hero.preco}</b>
              {" · "}
              {hero.precoNota}
            </p>
            <a className="scroll-link" href="#dentro">
              {hero.ancora} ↓
            </a>
          </div>
        </div>

        <div className="stage">
          <div className="tilt">
            <div className="halo" aria-hidden="true" />
            <div className="layer fan" aria-hidden="true">
              {fanPaginas.map((pagina, index) => (
                <span
                  key={pagina.imagem.src}
                  className="fan-page"
                  style={
                    {
                      "--k": index,
                      "--r": pagina.r,
                      "--tx": pagina.tx,
                      "--ty": pagina.ty,
                    } as CSSProperties
                  }
                >
                  <Image src={pagina.imagem} alt="" sizes="240px" />
                </span>
              ))}
            </div>
            <div className="layer des">
              <div className="pop" style={{ animationDelay: "0.55s" }}>
                <div className="float">
                  <Image
                    src={caixaDesafios}
                    alt="Capa dos 100+ desafios de Python, com 122 desafios dentro"
                    quality={100}
                    loading="eager"
                    sizes={sizesDesafios}
                  />
                </div>
                <div className="badge122" aria-hidden="true">
                  <span>
                    <b>122</b>
                    desafios dentro
                  </span>
                </div>
              </div>
            </div>
            <div className="layer apo">
              <div className="pop" style={{ animationDelay: "0.35s" }}>
                <div className="float">
                  <Image
                    src={caixaApostila}
                    alt="Capa da apostila Aprenda Python de UMA VEZ POR TODAS"
                    priority
                    fetchPriority="high"
                    quality={100}
                    sizes={sizesApostila}
                  />
                </div>
              </div>
            </div>
            <div className="layer term">
              <div className="pop term-card" style={{ animationDelay: "1.4s" }} aria-hidden="true">
                <div className="bar">
                  <i />
                  <i />
                  <i />
                  <span>validar.py</span>
                </div>
                <Terminal />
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
