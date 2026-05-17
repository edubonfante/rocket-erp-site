import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidade — Rocket ERP",
  description: "Política de privacidade e proteção de dados da Rocket Consultoria, em conformidade com a LGPD (Lei 13.709/2018).",
};

export default function Privacidade() {
  return (
    <main className="min-h-screen bg-dark font-dm">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 pt-32 pb-20">
        <div className="mb-10">
          <Link href="/" className="text-[13px] text-muted hover:text-cream transition-colors flex items-center gap-1 mb-6">
            ← Voltar
          </Link>
          <div className="text-[11px] font-medium tracking-[0.1em] text-accent uppercase mb-3">legal</div>
          <h1 className="font-syne font-bold text-[36px] tracking-[-1px] text-cream mb-2">Política de Privacidade</h1>
          <p className="text-muted text-[14px]">Última atualização: maio de 2026 · Em conformidade com a Lei nº 13.709/2018 (LGPD)</p>
        </div>

        <div className="prose prose-invert max-w-none space-y-8 text-[15px] leading-relaxed text-muted">

          <section>
            <h2 className="font-syne font-semibold text-[20px] text-cream mb-3">1. Quem somos</h2>
            <p>
              A <strong className="text-cream">Rocket Consultoria</strong> ("Rocket", "nós" ou "nosso") é responsável pelo desenvolvimento e operação da plataforma Rocket ERP, sistema de gestão financeira voltado ao setor de food service. Nosso contato para questões relacionadas à privacidade é:{" "}
              <a href="mailto:contato@rocketconsultoria.com" className="text-accent hover:text-accent2 transition-colors">
                contato@rocketconsultoria.com
              </a>
            </p>
          </section>

          <section>
            <h2 className="font-syne font-semibold text-[20px] text-cream mb-3">2. Dados coletados</h2>
            <p>Coletamos as seguintes categorias de dados pessoais e empresariais:</p>
            <ul className="list-disc pl-5 space-y-1 mt-3">
              <li><strong className="text-cream">Dados de cadastro:</strong> nome completo, e-mail, telefone, cargo</li>
              <li><strong className="text-cream">Dados empresariais:</strong> razão social, CNPJ, endereço fiscal</li>
              <li><strong className="text-cream">Dados financeiros:</strong> demonstrativos de resultado (DRE), custo de mercadoria vendida (CMV), extratos bancários (OFX), notas fiscais eletrônicas (NF-e)</li>
              <li><strong className="text-cream">Dados de acesso:</strong> endereço IP, navegador, sistema operacional, logs de acesso e uso da plataforma</li>
              <li><strong className="text-cream">Documentos digitalizados:</strong> imagens de notas fiscais, comprovantes e documentos enviados via OCR</li>
            </ul>
          </section>

          <section>
            <h2 className="font-syne font-semibold text-[20px] text-cream mb-3">3. Finalidade do tratamento</h2>
            <p>Utilizamos seus dados para:</p>
            <ul className="list-disc pl-5 space-y-1 mt-3">
              <li>Prestar os serviços contratados, incluindo geração de relatórios financeiros e dashboards</li>
              <li>Autenticar e autorizar o acesso à plataforma</li>
              <li>Processar pagamentos e emitir cobranças</li>
              <li>Enviar comunicações de suporte, atualizações e manutenção</li>
              <li>Cumprir obrigações legais e regulatórias</li>
              <li>Melhorar continuamente a plataforma com base em dados agregados e anonimizados</li>
            </ul>
          </section>

          <section>
            <h2 className="font-syne font-semibold text-[20px] text-cream mb-3">4. Base legal</h2>
            <p>O tratamento dos dados é fundamentado nas seguintes bases legais previstas na LGPD:</p>
            <ul className="list-disc pl-5 space-y-1 mt-3">
              <li><strong className="text-cream">Execução de contrato</strong> (art. 7º, V): para prestação dos serviços contratados</li>
              <li><strong className="text-cream">Cumprimento de obrigação legal</strong> (art. 7º, II): para atendimento de requisitos fiscais e regulatórios</li>
              <li><strong className="text-cream">Legítimo interesse</strong> (art. 7º, IX): para segurança, prevenção a fraudes e melhoria da plataforma</li>
              <li><strong className="text-cream">Consentimento</strong> (art. 7º, I): para envio de comunicações de marketing, quando aplicável</li>
            </ul>
          </section>

          <section>
            <h2 className="font-syne font-semibold text-[20px] text-cream mb-3">5. Compartilhamento de dados</h2>
            <p>Seus dados poderão ser compartilhados com:</p>
            <ul className="list-disc pl-5 space-y-1 mt-3">
              <li><strong className="text-cream">Supabase:</strong> banco de dados e autenticação (infraestrutura cloud segura)</li>
              <li><strong className="text-cream">Google Cloud:</strong> hospedagem da aplicação (Cloud Run)</li>
              <li><strong className="text-cream">Parceiros de pagamento:</strong> processamento de cobranças (Pix, boleto, cartão)</li>
              <li><strong className="text-cream">Autoridades competentes:</strong> quando exigido por lei ou ordem judicial</li>
            </ul>
            <p className="mt-3">
              <strong className="text-cream">Não vendemos, alugamos ou comercializamos seus dados</strong> com terceiros para fins publicitários.
            </p>
          </section>

          <section>
            <h2 className="font-syne font-semibold text-[20px] text-cream mb-3">6. Retenção de dados</h2>
            <p>
              Mantemos seus dados pelo período necessário à prestação dos serviços e ao cumprimento de obrigações legais. Dados financeiros são retidos por até 5 anos após o encerramento do contrato, conforme requisitos fiscais brasileiros. Após esse período, os dados são excluídos ou anonimizados.
            </p>
          </section>

          <section>
            <h2 className="font-syne font-semibold text-[20px] text-cream mb-3">7. Seus direitos</h2>
            <p>Como titular de dados, você tem os seguintes direitos garantidos pela LGPD:</p>
            <ul className="list-disc pl-5 space-y-1 mt-3">
              <li>Confirmação da existência de tratamento</li>
              <li>Acesso aos dados tratados</li>
              <li>Correção de dados incompletos, inexatos ou desatualizados</li>
              <li>Anonimização, bloqueio ou eliminação de dados desnecessários</li>
              <li>Portabilidade dos dados a outro fornecedor</li>
              <li>Eliminação dos dados tratados com base em consentimento</li>
              <li>Informação sobre compartilhamento de dados</li>
              <li>Revogação do consentimento</li>
            </ul>
            <p className="mt-3">
              Para exercer seus direitos, entre em contato pelo e-mail:{" "}
              <a href="mailto:contato@rocketconsultoria.com" className="text-accent hover:text-accent2 transition-colors">
                contato@rocketconsultoria.com
              </a>
            </p>
          </section>

          <section>
            <h2 className="font-syne font-semibold text-[20px] text-cream mb-3">8. Segurança</h2>
            <p>
              Adotamos medidas técnicas e organizacionais para proteger seus dados, incluindo criptografia em trânsito (TLS/HTTPS), controle de acesso baseado em perfil (RBAC), logs de auditoria, e políticas de segurança em conformidade com boas práticas do mercado. Em caso de incidente de segurança que possa afetar seus dados, notificaremos você e a ANPD conforme exigido pela LGPD.
            </p>
          </section>

          <section>
            <h2 className="font-syne font-semibold text-[20px] text-cream mb-3">9. Cookies</h2>
            <p>
              Utilizamos cookies estritamente necessários para funcionamento da plataforma (autenticação e sessão). Não utilizamos cookies de rastreamento ou publicidade comportamental.
            </p>
          </section>

          <section>
            <h2 className="font-syne font-semibold text-[20px] text-cream mb-3">10. Contato — Encarregado de Dados (DPO)</h2>
            <p>
              Para dúvidas, solicitações ou reclamações relacionadas ao tratamento de dados pessoais, entre em contato com nosso Encarregado de Dados:
            </p>
            <div className="mt-3 bg-dark2 border border-white/[0.07] rounded-xl p-5">
              <p className="text-cream font-medium">Rocket Consultoria</p>
              <p>E-mail: <a href="mailto:contato@rocketconsultoria.com" className="text-accent">contato@rocketconsultoria.com</a></p>
              <p>Site: <a href="https://rocketconsultoria.com" className="text-accent">rocketconsultoria.com</a></p>
            </div>
          </section>

          <section>
            <h2 className="font-syne font-semibold text-[20px] text-cream mb-3">11. Alterações</h2>
            <p>
              Esta política pode ser atualizada periodicamente. Notificaremos os usuários sobre mudanças relevantes por e-mail ou aviso na plataforma. A versão mais recente estará sempre disponível nesta página.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
