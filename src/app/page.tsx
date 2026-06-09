import { headers } from "next/headers";
import Hero from "@/components/Hero";
import BrandList from "@/components/BrandList";
import FAQ from "@/components/FAQ";
import CookieConsent from "@/components/CookieConsent";
import { getLandingPageData, getPageBrands } from "@/lib/api";
import { ShieldCheck, Zap, Award, Users } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ gclid?: string }>;
}) {
  const headerList = await headers();
  const userAgent = headerList.get("user-agent") || "";
  const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
  const isMobile = mobileRegex.test(userAgent);
  const { gclid } = await searchParams;
  const hasGclid = !!gclid;

  const landingPage = await getLandingPageData();
  const brands = landingPage ? await getPageBrands(landingPage.id, isMobile, hasGclid) : [];

  return (
    <div className="flex flex-col">
      <Hero 
        headText={landingPage?.headText || "Os Melhores Cassinos Online do Reino Unido — Junho 2026"} 
        headParagraph={landingPage?.headParagraph || "Descubra destinos de jogo online de elite com ofertas de bónus excecionais."} 
      />

      <section id="brands" className="bg-background py-8">
        <BrandList partners={brands} isMobile={isMobile} />
      </section>

      {/* Unique UI Section - Why Choose Us */}
      <section className="py-20 bg-panel/20 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold md:text-5xl mb-4">O Que Torna o <span className="text-primary">IberiaCasino</span> a Sua Melhor Escolha?</h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">As nossas análises independentes, conduzidas por profissionais experientes, guiam-no até às opções de jogo mais confiáveis e vantajosas do mercado atual.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "Operadores Licenciados", desc: "Todos os cassinos que recomendamos cumprem integralmente os requisitos legais e os padrões de segurança vigentes no setor." },
              { icon: Zap, title: "Pagamentos Ágeis", desc: "Selecionamos plataformas reconhecidas pela rapidez nos levantamentos e pela fiabilidade dos seus sistemas financeiros." },
              { icon: Award, title: "Promoções Exclusivas", desc: "Aceda a ofertas especiais e bónus diferenciados disponíveis apenas para os membros da nossa comunidade." },
              { icon: Users, title: "Avaliações Reais", desc: "Compilamos experiências autênticas de jogadores para garantir uma perspetiva isenta e fundamentada em factos." }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center p-6 rounded-2xl bg-panel border border-border hover:border-primary/30 transition-all">
                <div className="mb-4 p-3 rounded-full bg-primary/10 text-primary">
                  <item.icon size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-foreground/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Large Content Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose prose-invert">
            <h2 className="text-3xl font-bold mb-6">Tudo o Que Precisa de Saber Sobre Cassinos Online</h2>
            <p className="mb-4">
              Escolher um cassino online entre tantas opções disponíveis pode ser uma tarefa complexa. O IberiaCasino reúne toda a informação relevante num único lugar, facilitando a sua decisão com dados atualizados sobre os melhores operadores do mercado.
            </p>
            <h3 className="text-2xl font-bold mb-4">Critérios de um Cassino Online de Excelência</h3>
            <ul className="list-disc pl-6 mb-6 space-y-2 text-foreground/80">
              <li><strong>Regulação Verificada:</strong> Certifique-se de que o operador detém licença emitida por uma entidade reguladora reconhecida a nível internacional.</li>
              <li><strong>Catálogo Diversificado:</strong> Opte por plataformas que disponibilizam um leque alargado de slots, jogos de mesa e experiências em direto com dealers reais.</li>
              <li><strong>Métodos de Pagamento Variados:</strong> As melhores plataformas oferecem múltiplas formas de depósito e levantamento, desde cartões bancários a carteiras digitais e transferências instantâneas.</li>
              <li><strong>Suporte Permanente:</strong> Um atendimento ao cliente disponível a qualquer hora, por diferentes vias, é indispensável para uma experiência de jogo sem contratempos.</li>
            </ul>
            <p>
              A nossa equipa acompanha continuamente a evolução do setor para manter as nossas sugestões rigorosas e úteis. Quer seja um jogador veterano ou esteja a dar os primeiros passos, o nosso compromisso é sempre com uma experiência de jogo saudável e equilibrada.
            </p>
          </div>
        </div>
      </section>

      <FAQ />
      <CookieConsent />
    </div>
  );
}
