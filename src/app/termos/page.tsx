import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Termos de Uso — Rocket ERP",
  description: "Termos e condições de uso da plataforma Rocket ERP, desenvolvida pela Rocket Consultoria.",
};

export default function Termos() {
  return (
    <main className="min-h-screen bg-dark font-dm">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 pt-32 pb-20">
        <div className="mb-10">
          <Link href="/" className="text-[13px] text-muted hover:text-cream transition-colors flex items-center gap-1 mb-6">
            ← Voltar
          </Link>
          <div className="text-[11px] font-medium tracking-[0.1em] text-accent uppercase mb-3">legal</div>
          <h1 className="font-syne font-bold text-[36px] tracking-[-1px] text-cream mb-2">Termos de Uso</h1>
          <p className="text-muted text-[14px]">Última atualização: maio de 2026</p>
        </div>

        <div className="space-y-8 text-[15px] leading-relaxed text-muted">

          <section>
            <h2 className="font-syne font-semibold text-[20px] text-cream mb-3">1. Objeto</h2>
            <p>
              Os presentes Termos de Uso regulam o acesso e a utilização da plataforma Rocket ERP, sistema de gestão financeira para o setor de food service desenvolvido e operado pela <strong className="text-cream">Rocket Consultoria</strong> ("Rocket"). Ao acessar ou utilizar a plataforma, o usuário ("Cliente") concorda integralmente com estes termos.
            </p>
          </section>

          <section>
            <h2 className="font-syne font-semibold text-[20px] text-cream mb-3">2. Cadastro e acesso</h2>
            <p>Para utilizar a plataforma, o Cliente deve:</p>
            <ul className="list-disc pl-5 space-y-1 mt-3">
              <li>Ser pessoa jurídica legalmente constituída no Brasil</li>
              <li>Fornecer informações cadastrais verdadeiras, completas e atualizadas</li>
              <li>Manter a confidencialidade de suas credenciais de acesso</li>
              <li>Notificar imediatamente a Rocket em caso de acesso não autorizado à conta</li>
            </ul>
            <p className="mt-3">
              O Cliente é responsável por todas as atividades realizadas com suas credenciais. A Rocket não se responsabiliza por acessos indevidos decorrentes de negligência do Cliente na guarda de suas senhas.
            </p>
          </section>

          <section>
            <h2 className="font-syne font-semibold text-[20px] text-cream mb-3">3. Planos e pagamento</h2>
            <p>
              A plataforma é oferecida mediante assinatura mensal, conforme os planos disponíveis em{" "}
              <a href="https://rocketconsultoria.com/#planos" className="text-accent hover:text-accent2 transition-colors">
                rocketconsultoria.com
              </a>. O pagamento pode ser realizado via Pix, boleto bancário ou cartão de crédito, tendo como parceiro bancário o Itaú.
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-3">
              <li>As cobranças são realizadas mensalmente, no mesmo dia da contratação</li>
              <li>O não pagamento até a data de vencimento poderá resultar na suspensão temporária do acesso</li>
              <li>Os preços poderão ser reajustados com aviso prévio de 30 dias</li>
              <li>Não há fidelidade mínima, salvo acordo específico em contrato separado</li>
              <li>O plano Consultoria é formalizado mediante proposta comercial individualizada</li>
            </ul>
          </section>

          <section>
            <h2 className="font-syne font-semibold text-[20px] text-cream mb-3">4. Obrigações do cliente</h2>
            <p>O Cliente compromete-se a:</p>
            <ul className="list-disc pl-5 space-y-1 mt-3">
              <li>Utilizar a plataforma exclusivamente para fins lícitos e legítimos</li>
              <li>Não tentar acessar áreas restritas ou dados de outros usuários</li>
              <li>Não realizar engenharia reversa, cópia ou reprodução do software</li>
              <li>Não utilizar a plataforma para armazenar conteúdo ilegal, difamatório ou que viole direitos de terceiros</li>
              <li>Manter seus dados cadastrais atualizados</li>
              <li>Inserir dados financeiros fidedignos para garantia da integridade dos relatórios</li>
            </ul>
          </section>

          <section>
            <h2 className="font-syne font-semibold text-[20px] text-cream mb-3">5. Obrigações da Rocket</h2>
            <p>A Rocket compromete-se a:</p>
            <ul className="list-disc pl-5 space-y-1 mt-3">
              <li>Manter a plataforma disponível com SLA mínimo de 99% ao mês, exceto em manutenções programadas</li>
              <li>Comunicar manutenções com antecedência mínima de 24 horas</li>
              <li>Realizar backups regulares dos dados dos clientes</li>
              <li>Tratar os dados do Cliente em conformidade com a LGPD e nossa Política de Privacidade</li>
              <li>Oferecer suporte técnico conforme o plano contratado</li>
            </ul>
          </section>

          <section>
            <h2 className="font-syne font-semibold text-[20px] text-cream mb-3">6. Propriedade intelectual</h2>
            <p>
              Todos os direitos sobre a plataforma Rocket ERP, incluindo software, design, marca, logotipos, metodologias e documentação, são de propriedade exclusiva da Rocket Consultoria. A contratação dos serviços não implica cessão de qualquer direito de propriedade intelectual ao Cliente.
            </p>
            <p className="mt-3">
              O Cliente mantém a propriedade integral sobre seus dados financeiros inseridos na plataforma.
            </p>
          </section>

          <section>
            <h2 className="font-syne font-semibold text-[20px] text-cream mb-3">7. Limitação de responsabilidade</h2>
            <p>
              A Rocket não se responsabiliza por decisões gerenciais ou financeiras tomadas com base nos relatórios gerados pela plataforma. Os dados apresentados dependem da qualidade e da veracidade das informações inseridas pelo Cliente.
            </p>
            <p className="mt-3">
              Em nenhuma hipótese a Rocket será responsável por danos indiretos, lucros cessantes ou perda de dados decorrentes do uso ou da impossibilidade de uso da plataforma, exceto nos casos previstos em lei.
            </p>
          </section>

          <section>
            <h2 className="font-syne font-semibold text-[20px] text-cream mb-3">8. Rescisão</h2>
            <p>
              Qualquer das partes pode rescindir o contrato a qualquer momento, mediante comunicação prévia de 30 dias. O Cliente poderá solicitar a exportação de seus dados antes do encerramento. Após a rescisão, os dados serão mantidos por 90 dias e então excluídos, conforme nossa Política de Privacidade.
            </p>
            <p className="mt-3">
              A Rocket poderá suspender ou encerrar o acesso imediatamente em caso de violação destes Termos, sem direito a reembolso do período não utilizado.
            </p>
          </section>

          <section>
            <h2 className="font-syne font-semibold text-[20px] text-cream mb-3">9. Alterações</h2>
            <p>
              A Rocket poderá modificar estes Termos a qualquer momento. Alterações relevantes serão comunicadas por e-mail com antecedência mínima de 15 dias. O uso continuado da plataforma após a vigência das alterações constitui aceitação dos novos termos.
            </p>
          </section>

          <section>
            <h2 className="font-syne font-semibold text-[20px] text-cream mb-3">10. Foro e legislação aplicável</h2>
            <p>
              Estes Termos são regidos pelas leis da República Federativa do Brasil. As partes elegem o foro da Comarca de <strong className="text-cream">São Paulo/SP</strong> para dirimir quaisquer controvérsias decorrentes deste instrumento, com renúncia expressa a qualquer outro, por mais privilegiado que seja.
            </p>
          </section>

          <section>
            <h2 className="font-syne font-semibold text-[20px] text-cream mb-3">11. Contato</h2>
            <div className="bg-dark2 border border-white/[0.07] rounded-xl p-5">
              <p className="text-cream font-medium">Rocket Consultoria</p>
              <p>E-mail: <a href="mailto:contato@rocketconsultoria.com" className="text-accent">contato@rocketconsultoria.com</a></p>
              <p>Site: <a href="https://rocketconsultoria.com" className="text-accent">rocketconsultoria.com</a></p>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
