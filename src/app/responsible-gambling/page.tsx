export const dynamic = "force-dynamic";

export default function ResponsibleGambling() {
  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-8">Promoção do <span className="text-primary">Jogo Seguro</span></h1>
      <div className="max-w-4xl prose prose-invert">
        <p className="text-lg text-foreground/70 mb-8">
          O IberiaCasino assume um compromisso sério com a promoção de hábitos de jogo equilibrados e conscientes. Na nossa perspetiva, jogar deve ser uma forma de entretenimento — e nunca um meio de resolver dificuldades financeiras ou emocionais.
        </p>

        <h2 className="text-2xl font-bold mb-4">Como Jogar de Forma Responsável</h2>
        <ul className="list-disc pl-6 mb-8 space-y-2">
          <li>Estabeleça um limite de gastos antes de começar e respeite-o sempre.</li>
          <li>Jogue apenas com valores que possa dispensar sem comprometer o seu quotidiano.</li>
          <li>Nunca aumente as apostas na tentativa de recuperar perdas anteriores.</li>
          <li>Intercale sessões de jogo com intervalos frequentes para manter o discernimento.</li>
          <li>Abstenha-se de jogar quando estiver ansioso, stressado ou perturbado emocionalmente.</li>
        </ul>

        <h2 className="text-2xl font-bold mb-4">Reconhecer Quando o Jogo Se Torna um Problema</h2>
        <p className="mb-6">
          Reflita honestamente sobre o seu comportamento face ao jogo. Os seguintes sinais podem indicar que algo precisa de mudar:
        </p>
        <ul className="list-disc pl-6 mb-8 space-y-2">
          <li>Recorre ao jogo para fugir de problemas, solidão ou sentimentos negativos?</li>
          <li>Depois de perder, sente um impulso imediato para tentar recuperar o que perdeu?</li>
          <li>Tem dificuldade em parar antes de gastar todo o dinheiro disponível?</li>
          <li>Já omitiu ou mentiu sobre os valores que gasta ou o tempo que dedica ao jogo?</li>
        </ul>

        <h2 className="text-2xl font-bold mb-4">Apoio Especializado ao Seu Alcance</h2>
        <p className="mb-6">
          Caso precise de orientação ou suporte profissional, as seguintes entidades estão preparadas para ajudar:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 rounded-2xl bg-panel border border-border text-center flex flex-col items-center gap-4">
            <img src="/gamble-aware-logo.svg" alt="BeGambleAware" className="h-12 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all" />
            <h3 className="font-bold">BeGambleAware</h3>
            <a href="https://www.begambleaware.org" target="_blank" className="text-primary hover:underline mt-auto">Visitar Site</a>
          </div>
          <div className="p-6 rounded-2xl bg-panel border border-border text-center flex flex-col items-center gap-4">
            <img src="/gamcare.png" alt="GamCare" className="h-12 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all" />
            <h3 className="font-bold">GamCare</h3>
            <a href="https://www.gamcare.org.uk" target="_blank" className="text-primary hover:underline mt-auto">Visitar Site</a>
          </div>
          <div className="p-6 rounded-2xl bg-panel border border-border text-center flex flex-col items-center gap-4">
            <img src="/gamstop-vector-logo.svg" alt="GAMSTOP" className="h-12 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all" />
            <h3 className="font-bold">GAMSTOP</h3>
            <a href="https://www.gamstop.co.uk" target="_blank" className="text-primary hover:underline mt-auto">Visitar Site</a>
          </div>
        </div>
      </div>
    </div>
  );
}
