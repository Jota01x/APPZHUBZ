import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Copy, Check, Search } from 'lucide-react';

const Objections: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('all');

  const objections = [
    {
      id: 'ig-only',
      category: 'Redes Sociais',
      title: 'Já tenho Instagram, não preciso de site',
      situation: 'Quando o cliente acha que só as redes sociais já bastam.',
      rebuttal: 'No Instagram as pessoas estão apenas passando o tempo. No Google, quem pesquisa já está procurando para comprar naquele momento.',
      script: 'Entendo perfeitamente, o Instagram é ótimo para relacionamento. Mas já parou para pensar que quando alguém realmente decide comprar algo, ela vai no Google pesquisar? Se você não está lá com um site oficial, você acaba perdendo esse cliente para quem tem um site.'
    },
    {
      id: 'price',
      category: 'Preço',
      title: 'Está muito caro / Não posso agora',
      situation: 'Quando o cliente acha o valor alto e ainda não viu o retorno.',
      rebuttal: 'Mostre que um único cliente novo vindo pelo Google já pode pagar o valor do site.',
      script: 'Compreendo, o momento exige cuidado mesmo. Mas pensa comigo: quanto custa perder clientes toda semana por não ser encontrado no Google? Com apenas alguns atendimentos novos que vierem pelo site, o valor já se paga sozinho e o site continua funcionando para você.'
    },
    {
      id: 'later',
      category: 'Para Depois',
      title: 'Vou deixar para depois',
      situation: 'Quando o cliente quer adiar a decisão por falta de pressa.',
      rebuttal: 'Quanto antes o site entrar no ar, mais rápido o Google começa a mostrar a empresa nas buscas da cidade.',
      script: 'Eu entendo que você tenha outras prioridades agora. Só vale lembrar que o Google leva um tempinho para começar a mostrar sites novos nas buscas. Quanto antes colocarmos no ar, mais rápido você começa a aparecer na sua região.'
    },
    {
      id: 'friend',
      category: 'Concorrência',
      title: 'Conheço alguém que faz mais barato',
      situation: 'Quando o cliente compara com alguém que cobra muito barato.',
      rebuttal: 'Um site mal feito ou lento afasta o cliente. O foco aqui é ter um site bonito, rápido e pronto para gerar mensagens no WhatsApp.',
      script: 'Existem sim opções mais baratas, mas o que eu entrego é um site pensado para passar confiança e levar o cliente direto para o seu WhatsApp. Um site lento ou amador acaba afastando quem entra. Aqui você tem uma apresentação profissional de verdade.'
    }
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredObjections = objections.filter(obj => {
    const matchesSearch =
      obj.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      obj.rebuttal.toLowerCase().includes(searchTerm.toLowerCase()) ||
      obj.script.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = selectedTag === 'all' || obj.category === selectedTag;
    return matchesSearch && matchesTag;
  });

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Contorno de Objeções
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Respostas objetivas para as principais dúvidas e objeções de clientes.
          </p>
        </div>

        {/* Search Input */}
        <div className="w-full md:w-72 relative">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar dúvida..."
            className="w-full pl-9 pr-4 py-2.5 bg-zinc-900 border border-white/[0.08] rounded-xl text-xs text-white placeholder:text-zinc-500 focus:border-red-500 outline-none transition-colors"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar">
        {['all', 'Redes Sociais', 'Preço', 'Para Depois', 'Concorrência'].map(tag => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap ${
              selectedTag === tag
                ? 'bg-red-600 text-white'
                : 'bg-zinc-900 text-zinc-400 hover:text-white border border-white/[0.08]'
            }`}
          >
            {tag === 'all' ? 'Todas' : tag}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="space-y-4">
        {filteredObjections.length > 0 ? (
          filteredObjections.map((obj) => (
            <motion.div
              key={obj.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-zinc-900 border border-white/[0.08] rounded-2xl p-4 sm:p-6 space-y-5"
            >
              <div>
                <span className="text-xs font-medium text-red-400">
                  {obj.category}
                </span>
                <h2 className="text-lg font-semibold text-white mt-1">
                  "{obj.title}"
                </h2>
                <p className="text-xs text-zinc-400 mt-1">
                  {obj.situation}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-black/30 border border-white/[0.05]">
                <p className="text-xs font-medium text-zinc-400 mb-1">
                  O que explicar para o cliente
                </p>
                <p className="text-sm text-zinc-200 leading-relaxed">
                  {obj.rebuttal}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-black/40 border border-white/[0.06] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-zinc-400">
                    Resposta pronta para copiar
                  </span>
                  <button
                    onClick={() => handleCopy(obj.script, obj.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      copiedId === obj.id
                        ? 'bg-emerald-600 text-white'
                        : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200'
                    }`}
                  >
                    {copiedId === obj.id ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copiedId === obj.id ? 'Copiado!' : 'Copiar'}</span>
                  </button>
                </div>
                <p className="text-sm text-zinc-200 leading-relaxed">
                  "{obj.script}"
                </p>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="p-10 text-center bg-zinc-900 border border-white/[0.08] rounded-2xl">
            <p className="text-sm text-zinc-400">
              Nenhuma resposta encontrada para essa busca.
            </p>
            <button
              onClick={() => { setSearchTerm(''); setSelectedTag('all'); }}
              className="mt-4 px-4 py-2 bg-red-600 text-white rounded-xl text-xs font-medium"
            >
              Mostrar todas
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Objections;
