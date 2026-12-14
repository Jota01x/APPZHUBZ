import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Copy, Check } from 'lucide-react';
import { View } from '../types';

interface Props {
  setView?: (view: View) => void;
}

const Approaches: React.FC<Props> = () => {
  const [activeApproach, setActiveApproach] = useState(0);
  const [copiedId, setCopiedId] = useState<string | number | null>(null);

  const approaches = [
    {
      id: 1,
      shortLabel: 'Abordagem 1',
      title: 'Instagram e Contato Rápido',
      description: 'Ideal para empresas ativas no Instagram que ainda não aparecem no Google.',
      fullText: `Oi! Tudo bem? 😊\n\nVi o trabalho da sua empresa no Instagram, muito bom! Posso te fazer uma pergunta rápida?\n\nEntão, procurei sua empresa no Google e vi que vocês ainda não têm um site, né?\n\nTe pergunto porque criei um site recente para uma empresa de mesmo segmento e ele já está trazendo clientes novos pelo Google e pelo Instagram. Dá uma olhada: [link do site]\n\nFicou simples, rápido e já leva a pessoa direto para o WhatsApp. Achei que combinaria muito com vocês.\n\nSe quiser, monto uma ideia de como ficaria o de vocês, sem compromisso. Faz sentido para você?`,
    },
    {
      id: 2,
      shortLabel: 'Abordagem 2',
      title: 'Demanda de Busca no Google',
      description: 'Mostra para o cliente quantas pessoas procuram pelo serviço dele na região.',
      fullText: `Oiii! Tudo bem?\n\nHoje a maioria dos clientes de vocês chega mais por Instagram ou por indicação?\n\nEntendi! Isso é muito comum. A maioria das empresas que atendo estava assim também.\n\nNotei que sua empresa ainda não aparece no Google quando alguém pesquisa na sua região. É um público que já quer comprar e hoje está indo para outros.\n\nFiz um site assim para uma empresa de segmento parecido, olha como ficou: [link do site]\n\nEle aparece nas buscas e conecta com o Instagram, então um alimenta o outro. E o melhor: eu faço de um jeito leve e acessível, pensado para pequenos negócios.\n\nQuer que eu te mostre como ficaria o de vocês?`,
    },
    {
      id: 3,
      shortLabel: 'Abordagem 3',
      title: 'Apresentação Direta',
      description: 'Contato rápido e objetivo valorizando o trabalho atual da empresa.',
      fullText: `Olá! Tudo bem? Posso te mostrar uma ideia que fiz pensando em negócios como o seu? Leva 1 minuto 🙂\n\nCrio sites para empresas que querem atrair mais clientes pelo Google e redes sociais.\n\nFiz este aqui para uma empresa no seu nicho de atuação: [link do site]\n\nPercebi que seu negócio ainda não tem um site, e seu perfil tem tudo para converter bem: ótimo conteúdo, só falta ser encontrado por quem pesquisa no Google.\n\nO processo é simples: eu cuido de tudo e você não precisa entender nada de tecnologia. Se quiser, te mando uma prévia de como ficaria, sem custo e sem compromisso.`,
    }
  ];

  const handleCopyPreset = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Abordagens
        </h1>
        <p className="text-sm text-zinc-400 mt-1">
          Selecione um modelo pronto e envie pelo WhatsApp para o cliente.
        </p>
      </div>

      {/* Apple Segmented Control */}
      <div className="grid grid-cols-3 sm:inline-flex w-full sm:w-auto p-1 bg-zinc-900 border border-white/[0.08] rounded-xl">
        {approaches.map((approach, index) => (
          <button
            key={approach.id}
            onClick={() => setActiveApproach(index)}
            className={`px-2.5 sm:px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap text-center ${
              activeApproach === index
                ? 'bg-red-600 text-white'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            {approach.shortLabel}
          </button>
        ))}
      </div>

      {/* Message Card */}
      <motion.div
        key={approaches[activeApproach].id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18 }}
        className="bg-zinc-900 border border-white/[0.08] rounded-2xl p-4 sm:p-6 md:p-8 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/[0.06]">
          <div>
            <h2 className="text-lg font-semibold text-white">
              {approaches[activeApproach].title}
            </h2>
            <p className="text-sm text-zinc-400 mt-0.5">
              {approaches[activeApproach].description}
            </p>
          </div>

          <button
            onClick={() => handleCopyPreset(approaches[activeApproach].fullText, `full-${activeApproach}`)}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors shrink-0 ${
              copiedId === `full-${activeApproach}`
                ? 'bg-emerald-600 text-white'
                : 'bg-red-600 hover:bg-red-500 text-white'
            }`}
          >
            {copiedId === `full-${activeApproach}` ? <Check size={14} /> : <Copy size={14} />}
            <span>{copiedId === `full-${activeApproach}` ? 'Copiado!' : 'Copiar abordagem'}</span>
          </button>
        </div>

        <div className="bg-black/40 border border-white/[0.06] rounded-xl p-5 sm:p-6">
          <p className="text-sm sm:text-[15px] text-zinc-200 leading-relaxed whitespace-pre-wrap">
            {approaches[activeApproach].fullText}
          </p>
        </div>
      </motion.div>

      {/* Simple Helpful Tips */}
      <div className="bg-zinc-900 border border-white/[0.08] rounded-2xl p-6 sm:p-7 space-y-4">
        <h3 className="text-base font-semibold text-white">
          Dicas simples para conversar melhor
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: 'Chame pelo nome', desc: 'Use o nome da empresa ou do responsável para gerar confiança logo no início.' },
            { title: 'Mostre um exemplo', desc: 'Enviar um link de prévia ajuda o cliente a visualizar o resultado na hora.' },
            { title: 'Fale de clientes novos', desc: 'Explique que o site ajuda a pessoa a ser encontrada por quem pesquisa no Google.' },
            { title: 'Sem termos difíceis', desc: 'Evite palavras técnicas. Fale de forma simples sobre como o site traz contatos.' },
            { title: 'Destaque a praticidade', desc: 'Deixe claro que você cuida de toda a parte técnica para ele não ter trabalho.' },
            { title: 'Valor transparente', desc: 'Explique que o pagamento é único e sem mensalidades complicadas.' }
          ].map((tip, i) => (
            <div key={i} className="p-4 rounded-xl bg-black/30 border border-white/[0.05] space-y-1">
              <p className="text-xs font-semibold text-white">{tip.title}</p>
              <p className="text-xs text-zinc-400 leading-relaxed">{tip.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Approaches;
