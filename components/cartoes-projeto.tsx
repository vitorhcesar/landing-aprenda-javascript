"use client";

import { CartaoSpotlight } from "@/components/cartao-spotlight";
import { apostila } from "@/data/conteudo";

export function CartoesProjeto() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="Projetos da apostila">
      {apostila.projetos.map((projeto, index) => (
        <li key={projeto.nome}>
          <CartaoSpotlight className="h-full rounded-2xl border border-accent/20 bg-navy/80 p-5">
            <p className="font-mono text-sm font-bold text-accent">0{index + 1}</p>
            <h3 className="mt-2 text-lg font-extrabold">{projeto.nome}</h3>
            <p className="mt-1 text-sm text-soft">{projeto.detalhe}</p>
          </CartaoSpotlight>
        </li>
      ))}
    </ul>
  );
}
