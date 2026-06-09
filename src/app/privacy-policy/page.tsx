export const dynamic = "force-dynamic";

export default function PrivacyPolicy() {
  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-8">Política de <span className="text-primary">Privacidade</span></h1>
      <div className="max-w-4xl prose prose-invert">
        <p className="text-sm text-foreground/50 mb-8">Última Atualização: Junho 2026</p>

        <h2 className="text-2xl font-bold mb-4">1. Dados que Recolhemos</h2>
        <p className="mb-6">
          A informação que recolhemos é limitada ao estritamente necessário. Inclui tipicamente identificadores técnicos como o seu endereço IP, tipo de browser e dados do dispositivo, obtidos via cookies com o objetivo de melhorar o desempenho do site e personalizar a experiência de navegação.
        </p>

        <h2 className="text-2xl font-bold mb-4">2. Utilização de Cookies</h2>
        <p className="mb-6">
          Os cookies são utilizados para monitorizar padrões de navegação e atribuir corretamente as referências de afiliados (incluindo parâmetros GCLID). Respeitamos as normas do Google Consent Mode V2, permitindo-lhe gerir as suas preferências de cookies a qualquer momento.
        </p>

        <h2 className="text-2xl font-bold mb-4">3. Links para Sites Externos</h2>
        <p className="mb-6">
          Este site inclui ligações para operadores de cassino externos. Cada uma dessas plataformas rege-se pela sua própria política de privacidade, não sendo o IberiaCasino responsável pelas práticas de tratamento de dados adotadas por terceiros.
        </p>

        <h2 className="text-2xl font-bold mb-4">4. Segurança dos Dados</h2>
        <p className="mb-6">
          Adotamos medidas técnicas e organizacionais adequadas para impedir o acesso, alteração ou divulgação não autorizados de quaisquer dados associados à sua visita.
        </p>

        <h2 className="text-2xl font-bold mb-4">5. Os Seus Direitos</h2>
        <p className="mb-6">
          Ao abrigo do RGPD e da legislação de proteção de dados aplicável, tem o direito de aceder, corrigir ou eliminar os seus dados pessoais. Entre em contacto connosco sempre que pretender exercer esses direitos.
        </p>
      </div>
    </div>
  );
}
