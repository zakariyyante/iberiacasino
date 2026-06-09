"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Como são selecionados e avaliados os cassinos que recomendamos?",
    answer: "A nossa metodologia de análise assenta em critérios objetivos e verificáveis. Cada operador é examinado quanto à sua licença, medidas de segurança, diversidade de jogos, transparência nas condições dos bónus, rapidez nos pagamentos e eficácia do apoio ao cliente. Só integramos a nossa lista as plataformas que passam por este crivo exigente.",
  },
  {
    question: "Posso confiar nos cassinos que o IberiaCasino recomenda?",
    answer: "Absolutamente. Cada operador listado no IberiaCasino detém licença válida emitida por organismos reguladores reconhecidos. Isso significa que estão obrigados a cumprir normas exigentes em matéria de proteção dos utilizadores, integridade dos jogos e promoção do jogo responsável.",
  },
  {
    question: "Que bónus de cassino se ajusta melhor ao meu perfil de jogo?",
    answer: "A oferta mais adequada depende das suas preferências enquanto jogador. Há quem valorize os bónus de depósito com percentagens elevadas, outros preferem rodadas gratuitas ou requisitos de apostas reduzidos. Em cada ficha de cassino disponibilizamos toda a informação necessária para que possa comparar e decidir com clareza.",
  },
  {
    question: "Consigo jogar nestes cassinos a partir do telemóvel ou tablet?",
    answer: "Sem dúvida. Os operadores que recomendamos foram pensados para funcionar em qualquer dispositivo. A esmagadora maioria oferece uma experiência otimizada via browser móvel, e vários deles disponibilizam ainda apps dedicadas para iOS e Android.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-panel/30 py-16">
      <div className="container mx-auto px-4">
        <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">
          Perguntas <span className="text-primary">Frequentes</span>
        </h2>
        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl border border-border bg-panel transition-all"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between p-5 text-left font-semibold hover:bg-primary/5"
              >
                <span>{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp size={20} className="text-primary" />
                ) : (
                  <ChevronDown size={20} className="text-foreground/40" />
                )}
              </button>
              <div
                className={cn(
                  "overflow-hidden transition-all duration-300 ease-in-out",
                  openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                )}
              >
                <div className="border-t border-border p-5 text-foreground/70">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
