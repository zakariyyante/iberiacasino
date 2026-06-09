export const dynamic = "force-dynamic";

export default function AboutUs() {
  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-8">Sobre o <span className="text-primary">IberiaCasino</span></h1>
      <div className="max-w-3xl prose prose-invert">
        <p className="text-lg text-foreground/70 mb-6">
          O IberiaCasino nasceu para ser a referência que os jogadores portugueses precisavam: um espaço onde a informação é honesta, atual e pensada para ajudar a tomar as melhores decisões. A nossa missão passa por tornar o jogo online acessível, seguro e gratificante para todos.
        </p>
        <h2 className="text-2xl font-bold mb-4">Quem Está Por Trás das Avaliações</h2>
        <p className="mb-6">
          A equipa do IberiaCasino é composta por profissionais com anos de experiência no universo do iGaming. Cada plataforma passa por um processo detalhado de análise antes de ser recomendada, com foco nos aspetos que mais importam: proteção do utilizador, diversidade de conteúdos e eficiência nos pagamentos.
        </p>
        <h2 className="text-2xl font-bold mb-4">O Que Nos Guia</h2>
        <p className="mb-6">
          Trabalhamos com total abertura relativamente às parcerias que mantemos, de forma a que as nossas análises nunca sejam influenciadas por interesses comerciais. O bem-estar do jogador vem sempre em primeiro lugar — e é por isso que apoiamos ativamente as iniciativas de jogo responsável em Portugal e além-fronteiras.
        </p>
      </div>
    </div>
  );
}
