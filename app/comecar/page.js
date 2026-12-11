import EntryGate from '../components/EntryGate';

export const metadata = {
  title: 'Começar Projeto | PageMaster',
  description:
    'Escolha o que você quer criar (Landing Page, Filtro WhatsApp, Loja Online ou Site Institucional) e veja preços, exemplos reais e atendimento direto no WhatsApp.',
  alternates: {
    canonical: '/comecar',
  },
};

export default function ComecarPage() {
  return (
    <main id="conteudo-principal">
      <EntryGate />
    </main>
  );
}
