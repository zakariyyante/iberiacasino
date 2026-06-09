"use client";

import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { getCurrentYear } from "@/lib/utils";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-[#0a0a0a] py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3">
              <img src="/iberiacasino_logo_transparent.png" alt="IberiaCasino Logo" className="h-28 w-auto" />
              <span className="text-3xl font-bold tracking-tighter text-foreground uppercase">
                IberiaCasino
              </span>
            </Link>
            <p className="text-sm text-foreground/60">
              A sua referência para análises independentes de cassinos online e acesso a promoções exclusivas. Trabalhamos apenas com operadores devidamente licenciados e supervisionados.
            </p>
            <div className="flex items-center gap-2">
              <span className="rounded bg-red-600 px-2 py-1 text-xs font-bold text-white">18+</span>
              <span className="text-xs text-foreground/60">JogoResponsável.pt</span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-primary">Links Rápidos</h3>
            <nav className="flex flex-col gap-2">
              <Link href="/about-us" className="text-sm text-foreground/60 hover:text-primary">Sobre Nós</Link>
              <Link href="/contact-us" className="text-sm text-foreground/60 hover:text-primary">Contacte-nos</Link>
              <Link href="/terms-and-conditions" className="text-sm text-foreground/60 hover:text-primary">Termos e Condições</Link>
              <Link href="/privacy-policy" className="text-sm text-foreground/60 hover:text-primary">Política de Privacidade</Link>
              <Link href="/responsible-gambling" className="text-sm text-foreground/60 hover:text-primary">Jogo Responsável</Link>
            </nav>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-primary">Conformidade Regulatória</h3>
            <p className="text-xs text-foreground/60">
              O jogo em excesso pode ser prejudicial. Encorajamos sempre uma participação equilibrada. Se sentir que o jogo está a afetar o seu bem-estar ou o de alguém próximo, recorra às entidades de apoio disponíveis:
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center flex flex-col items-center gap-6">
          <p className="text-[10px] text-foreground/40">
            O IberiaCasino é uma plataforma informativa e não opera jogos de azar. Todas as promoções listadas estão sujeitas aos termos do respetivo operador. Acesso exclusivo a maiores de 18 anos.
          </p>
          <p className="text-xs text-foreground/40">
          © {getCurrentYear()} IberiaCasino.com. Todos os direitos reservados. O jogo é estritamente para maiores de 18 anos.
        </p>
          <div className="flex flex-wrap justify-center gap-8 items-center grayscale opacity-50 hover:opacity-100 transition-opacity">
            <a href="https://www.begambleaware.org/" target="_blank" rel="noopener noreferrer" className="hover:grayscale-0 transition-all">
              <img src="/gamble-aware-logo.svg" alt="BeGambleAware" className="h-6" />
            </a>
            <a href="https://www.gamstop.co.uk/" target="_blank" rel="noopener noreferrer" className="hover:grayscale-0 transition-all">
              <img src="/gamstop-vector-logo.svg" alt="GamStop" className="h-6" />
            </a>
            <a href="https://www.gamcare.org.uk/" target="_blank" rel="noopener noreferrer" className="hover:grayscale-0 transition-all">
              <img src="/gamcare.png" alt="GamCare" className="h-6" />
            </a>
            <a href="https://www.icad.pt/" target="_blank" rel="noopener noreferrer" className="hover:grayscale-0 transition-all">
              <img src="/icad.png" alt="ICAD" className="h-6" />
            </a>
            <a href="https://www.srij.turismodeportugal.pt/pt" target="_blank" rel="noopener noreferrer" className="hover:grayscale-0 transition-all">
              <img src="/srij.png" alt="SRIJ" className="h-6" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
