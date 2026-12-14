import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Globe,
  Wand2,
  Target,
  MessageSquare,
  MessageCircle,
  ArrowRight,
  ArrowLeft,
  Database,
  Copy,
  Check,
  Layout,
  Star,
  ExternalLink,
  MapPin,
  Building2
} from 'lucide-react';
import { View } from '../types';
import { storage } from '../lib/storage';

interface Props {
  setView: (view: View) => void;
}

const SiteCreator: React.FC<Props> = ({ setView }) => {
  const NICHE_OPTIONS = [
    'Academia', 'Açaiteria', 'Advogado', 'Agência de Viagens', 'Arquitetura',
    'Autoescola', 'Barbearia', 'Buffet Infantil', 'Clínica de Estética', 'Clínica de Psicologia',
    'Clínica Veterinária', 'Concessionária', 'Consultório Odontológico', 'Contabilidade', 'Engenharia',
    'Escola de Idiomas', 'Escritório de Design', 'Estúdio de Yoga', 'Floricultura', 'Fotógrafo',
    'Hamburgueria', 'Imobiliária', 'Loja de Informática', 'Loja de Roupas', 'Oficina Mecânica',
    'Pet Shop', 'Pizzaria', 'Restaurante Japonês', 'Salão de Beleza', 'Supermercado'
  ];

  const EXTRA_COMPONENTS = [
    { id: 'faq', name: 'Perguntas Frequentes', icon: MessageSquare },
    { id: 'gallery', name: 'Galeria de Fotos', icon: Globe },
    { id: 'menu', name: 'Cardápio / Serviços', icon: Layout },
    { id: 'testimonials', name: 'Depoimentos', icon: Star },
    { id: 'contact', name: 'Contato', icon: Target },
    { id: 'blog', name: 'Blog / Notícias', icon: Database },
  ];

  const INDIVIDUAL_COLORS = [
    { name: 'Azul', hex: '#3b82f6' },
    { name: 'Vermelho', hex: '#ef4444' },
    { name: 'Verde', hex: '#10b981' },
    { name: 'Amarelo Ouro', hex: '#f59e0b' },
    { name: 'Indigo', hex: '#6366f1' },
    { name: 'Roxo', hex: '#8b5cf6' },
    { name: 'Rosa', hex: '#f43f5e' },
    { name: 'Azul Claro', hex: '#06b6d4' },
    { name: 'Laranja', hex: '#f97316' },
    { name: 'Lima', hex: '#84cc16' },
    { name: 'Pink', hex: '#d946ef' },
    { name: 'Verde Água', hex: '#14b8a6' },
    { name: 'Céu', hex: '#0ea5e9' },
    { name: 'Amarelo', hex: '#eab308' },
    { name: 'Cinza', hex: '#64748b' },
    { name: 'Branco', hex: '#ffffff' },
    { name: 'Grafite', hex: '#71717a' },
  ];

  const STYLE_PRESETS = [
    { id: 'futuristic', name: 'Moderno Escuro', desc: 'Visual escuro elegante com bastante contraste.' },
    { id: 'minimalist', name: 'Claro e Limpo', desc: 'Fundo claro, bastante espaço e leitura fácil.' },
    { id: 'corporate', name: 'Profissional', desc: 'Visual sério para passar confiança e credibilidade.' },
    { id: 'glassmorphism', name: 'Translúcido', desc: 'Cartões com leve efeito de vidro e transparência.' },
    { id: 'maximalist', name: 'Impactante', desc: 'Cores e títulos grandes para chamar atenção.' },
  ];

  const MODEL_PRESETS = [
    { id: 'landing_page', name: 'Página Única', description: 'Mostra o principal serviço e leva direto para o WhatsApp.' },
    { id: 'institutional', name: 'Site Completo', description: 'Apresenta a empresa, história, serviços e contato.' },
    { id: 'quiz', name: 'Página com Perguntas', description: 'Faz perguntas rápidas para entender o que o cliente precisa.' },
    { id: 'funnel', name: 'Página de Oferta Direta', description: 'Focada em uma promoção ou serviço específico.' },
    { id: 'portfolio', name: 'Portfólio de Trabalhos', description: 'Ideal para mostrar fotos de serviços já realizados.' },
  ];

  // Form states
  const [step, setStep] = useState(1);
  const [niche, setNiche] = useState('');
  const [country, setCountry] = useState('Brasil');
  const [state, setState] = useState('');
  const [city, setCity] = useState('');
  const [projectName, setProjectName] = useState('');
  const [businessPhone, setBusinessPhone] = useState('');
  const [businessAddress, setBusinessAddress] = useState('');
  const [offerPrice, setOfferPrice] = useState('500,00');
  const [observation, setObservation] = useState('');
  const [siteStyle, setSiteStyle] = useState('futuristic');
  const [selectedModel, setSelectedModel] = useState('landing_page');
  const [primaryColor, setPrimaryColor] = useState('#ef4444');
  const [secondaryColor, setSecondaryColor] = useState('#10b981');
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);

  // Step 4 state
  const [activeApproach, setActiveApproach] = useState(0);
  const [copiedId, setCopiedId] = useState<string | number | null>(null);

  const approaches = [
    {
      id: 1,
      shortLabel: 'Abordagem 1',
      title: 'Instagram e Contato Rápido',
      description: 'Ideal para empresas ativas no Instagram que ainda não possuem presença no Google.',
      fullText: `Oi! Tudo bem? 😊\n\nVi o trabalho da ${projectName || 'sua empresa'} no Instagram, muito bom! Posso te fazer uma pergunta rápida?\n\nEntão, procurei a ${projectName || 'sua empresa'} no Google e vi que vocês ainda não têm um site, né?\n\nTe pergunto porque criei um site recente para uma empresa de ${niche || 'segmento parecido'} e ele já está trazendo clientes novos pelo Google e pelo Instagram. Dá uma olhada: [link do site]\n\nFicou simples, rápido e já leva a pessoa direto para o WhatsApp. Achei que combinaria muito com a ${projectName || 'sua empresa'}.\n\nSe quiser, monto uma ideia de como ficaria o de vocês, sem compromisso. Faz sentido para você?`,
    },
    {
      id: 2,
      shortLabel: 'Abordagem 2',
      title: 'Demanda de Busca no Google',
      description: 'Evidencia a oportunidade de captar clientes que já pesquisam pelo serviço na região.',
      fullText: `Oiii! Tudo bem?\n\nHoje a maioria dos clientes de vocês chega mais por Instagram ou por indicação?\n\nEntendi! Isso é muito comum. A maioria das empresas que atendo estava assim também.\n\nNotei que a ${projectName || 'sua empresa'} ainda não aparece no Google quando alguém pesquisa "${niche ? `${niche} na sua cidade` : 'serviços na sua cidade'}". É um público que já quer comprar e hoje está indo para outros.\n\nFiz um site assim para uma empresa de ${niche || 'segmento parecido'}, olha como ficou: [link do site]\n\nEle aparece nas buscas e conecta com o Instagram, então um alimenta o outro. E o melhor: eu faço de um jeito leve e acessível, pensado para pequenos negócios.\n\nQuer que eu te mostre como ficaria o da ${projectName || 'sua empresa'}?`,
    },
    {
      id: 3,
      shortLabel: 'Abordagem 3',
      title: 'Apresentação Direta',
      description: 'Contato objetivo valorizando o perfil da empresa e oferecendo uma prévia sem compromisso.',
      fullText: `Olá! Tudo bem? Posso te mostrar uma ideia que fiz pensando em negócios como o seu? Leva 1 minuto 🙂\n\nCrio sites para empresas que querem atrair mais clientes pelo Google e redes sociais.\n\nFiz este aqui para uma empresa de referência no nicho de ${niche || 'atuação'}: [link do site]\n\nPercebi que a ${projectName || 'sua empresa'} ainda não tem um, e seu perfil tem tudo para converter bem: ótimo conteúdo, só falta ser encontrado por quem pesquisa no Google.\n\nO processo é simples: eu cuido de tudo e você não precisa entender nada de tecnologia. Se quiser, te mando uma prévia de como ficaria, sem custo e sem compromisso.`,
    }
  ];

  const getPromptText = () => {
    return `Crie um site para o nicho de "${niche || 'Geral'}".\n\n-- Identificação --\nNome do Projeto: ${projectName || 'Empresa Local'}\nEndereço: ${businessAddress || 'Endereço Comercial'}\nTelefone / WhatsApp: ${businessPhone || 'Telefone de Contato'}\n\n-- Aparência --\nEstilo: ${STYLE_PRESETS.find(s => s.id === siteStyle)?.name}\nFormato: ${MODEL_PRESETS.find(m => m.id === selectedModel)?.name}\nCores: Primária ${primaryColor} / Secundária ${secondaryColor}${selectedExtras.length > 0 ? `\n\n-- Seções Extras --\n${selectedExtras.map(id => EXTRA_COMPONENTS.find(e => e.id === id)?.name).join(', ')}` : ''}${observation ? `\n\n-- Observações --\n${observation}` : ''}\n\nO site deve ser moderno, totalmente responsivo para celular e desktop, e focado em levar o cliente para o WhatsApp.`;
  };

  const steps = [
    { id: 1, number: '1', name: 'Segmento' },
    { id: 2, number: '2', name: 'Localização' },
    { id: 3, number: '3', name: 'Estrutura' },
    { id: 4, number: '4', name: 'Abordagem' },
  ];

  const handleNext = () => {
    if (step === 3) {
      setStep(4);
    } else if (step === 4) {
      storage.saveSite({
        name: projectName || `${niche || 'Site'} Pro`,
        niche: niche || 'Negócios Locais',
        city: city || 'São Paulo',
        state: state || 'SP',
        phone: businessPhone || '',
        address: businessAddress || '',
        offerPrice: offerPrice || '500,00',
        status: 'prospecting',
        style: siteStyle,
        model: selectedModel,
        primaryColor,
        secondaryColor,
        extras: selectedExtras,
      });
      window.dispatchEvent(new Event('dashboard-refresh'));
      setView('dashboard');
    } else {
      setStep(prev => prev + 1);
    }
  };

  const handlePrev = () => setStep(prev => Math.max(prev - 1, 1));

  const isStepValid = (s: number) => {
    if (s === 1) return niche.trim().length > 0;
    if (s === 2) return city.trim().length > 0;
    if (s === 3) return projectName.trim().length > 0;
    return true;
  };

  const googleMapsSearchUrl = `https://www.google.com/maps/search/${encodeURIComponent((niche || 'empresas') + ' em ' + (city || 'São Paulo') + ' ' + state + ' ' + country)}`;

  const getWhatsAppUrl = () => {
    const raw = businessPhone || '';
    const cleanPhone = raw.replace(/\D/g, '');
    const phoneToUse =
      cleanPhone.length >= 10 && !cleanPhone.startsWith('55') && cleanPhone.length <= 11
        ? `55${cleanPhone}`
        : cleanPhone;
    const currentScriptMsg = approaches[activeApproach].fullText;
    return phoneToUse
      ? `https://wa.me/${phoneToUse}?text=${encodeURIComponent(currentScriptMsg)}`
      : `https://wa.me/?text=${encodeURIComponent(currentScriptMsg)}`;
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Criar Site
        </h1>
        <p className="text-sm text-zinc-400 mt-1">
          Configure os parâmetros do projeto em 4 etapas objetivas.
        </p>
      </div>

      {/* Apple Stepper */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-zinc-900 p-1.5 rounded-2xl border border-white/[0.08]">
        {steps.map((s) => {
          const isCurrent = step === s.id;
          const isPast = step > s.id;

          return (
            <button
              key={s.id}
              onClick={() => setStep(s.id)}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors ${
                isCurrent
                  ? 'bg-red-600 text-white'
                  : isPast
                  ? 'bg-zinc-800/70 text-zinc-200 hover:bg-zinc-800'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${
                  isCurrent
                    ? 'bg-white/20 text-white'
                    : isPast
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : 'bg-zinc-800 text-zinc-400'
                }`}
              >
                {isPast ? <Check size={13} /> : s.number}
              </span>
              <span className="text-xs sm:text-sm font-medium truncate">
                {s.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        {/* STEP 1: RAMO */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="bg-zinc-900 border border-white/[0.08] rounded-2xl p-4 sm:p-6 md:p-8 space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/[0.06]">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Segmento de atuação
                </h2>
                <p className="text-sm text-zinc-400 mt-0.5">
                  Selecione uma categoria abaixo ou digite o nicho da empresa.
                </p>
              </div>
              {niche && (
                <span className="text-xs font-medium text-red-400 shrink-0">
                  Selecionado: {niche}
                </span>
              )}
            </div>

            <div className="relative">
              <input
                type="text"
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                placeholder="Ex: Pizzaria, Barbearia, Clínica Odontológica..."
                className="w-full px-4 py-3.5 bg-zinc-800/80 border border-white/[0.08] rounded-xl text-white text-sm font-medium placeholder:text-zinc-500 outline-none focus:border-red-500 transition-colors"
              />
              {niche && (
                <button
                  onClick={() => setNiche('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-white px-2 py-1"
                >
                  Limpar
                </button>
              )}
            </div>

            <div className="space-y-3">
              <span className="text-xs font-medium text-zinc-400 block">
                Segmentos em alta demanda
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {NICHE_OPTIONS.map((opt) => {
                  const isSelected = niche === opt;
                  return (
                    <button
                      key={opt}
                      onClick={() => setNiche(opt)}
                      className={`px-3 py-2.5 rounded-xl text-xs font-medium text-center transition-colors border truncate ${
                        isSelected
                          ? 'bg-red-600 border-red-500 text-white'
                          : 'bg-black/30 border-white/[0.06] text-zinc-300 hover:bg-zinc-800 hover:text-white'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* STEP 2: CIDADE */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="bg-zinc-900 border border-white/[0.08] rounded-2xl p-4 sm:p-6 md:p-8 space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/[0.06]">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Localização do negócio
                </h2>
                <p className="text-sm text-zinc-400 mt-0.5">
                  Informe a cidade para mapear estabelecimentos da região.
                </p>
              </div>
              {niche && (
                <span className="text-xs font-medium text-red-400 shrink-0">
                  Segmento: {niche}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-300 block">País</label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="Brasil"
                  className="w-full px-3.5 py-3 bg-zinc-800/80 border border-white/[0.08] rounded-xl text-white text-sm outline-none focus:border-red-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-300 block">Estado</label>
                <input
                  type="text"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  placeholder="Ex: SP, RJ, MG..."
                  className="w-full px-3.5 py-3 bg-zinc-800/80 border border-white/[0.08] rounded-xl text-white text-sm outline-none focus:border-red-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-300 block">Cidade *</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Ex: São Paulo, Campinas..."
                  className="w-full px-3.5 py-3 bg-zinc-800/80 border border-white/[0.08] rounded-xl text-white text-sm outline-none focus:border-red-500 transition-colors"
                />
              </div>
            </div>

            {city ? (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-zinc-400">
                    Mostrando <strong className="text-white">{niche || 'empresas'}</strong> em <strong className="text-white">{city}{state ? ` - ${state}` : ''}</strong>
                  </span>
                  <a
                    href={googleMapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-red-400 hover:text-red-300 font-medium transition-colors"
                  >
                    <MapPin size={13} />
                    <span>Abrir no Google Maps</span>
                    <ExternalLink size={12} />
                  </a>
                </div>

                <div className="h-[260px] sm:h-[360px] md:h-[440px] rounded-xl border border-white/[0.08] overflow-hidden bg-black">
                  <iframe
                    src={`https://www.google.com/maps?q=${encodeURIComponent((niche || 'empresas') + ' em ' + city + ' ' + state + ' ' + country)}&output=embed`}
                    className="w-full h-full border-none"
                    title="Mapa da região"
                  />
                </div>
              </div>
            ) : (
              <div className="p-8 bg-black/30 border border-white/[0.06] rounded-xl text-center space-y-2">
                <Building2 className="mx-auto text-zinc-600" size={28} />
                <p className="text-sm text-zinc-400">
                  Digite o nome da cidade acima para visualizar o mapa.
                </p>
              </div>
            )}
          </motion.div>
        )}

        {/* STEP 3: DETALHES */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="space-y-6"
          >
            {/* Card 1: Dados da Empresa */}
            <div className="bg-zinc-900 border border-white/[0.08] rounded-2xl p-4 sm:p-6 md:p-8 space-y-5">
              <h2 className="text-lg font-semibold text-white pb-4 border-b border-white/[0.06]">
                Dados da empresa
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs font-medium text-zinc-300 block">
                    Nome da empresa *
                  </label>
                  <input
                    type="text"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder="Ex: Pizzaria Forno Nobre, Clínica OdontoMax..."
                    className="w-full px-3.5 py-3 bg-zinc-800/80 border border-white/[0.08] rounded-xl text-white text-sm outline-none focus:border-red-500 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300 block">
                    Telefone / WhatsApp
                  </label>
                  <input
                    type="text"
                    value={businessPhone}
                    onChange={(e) => setBusinessPhone(e.target.value)}
                    placeholder="(11) 99999-9999"
                    className="w-full px-3.5 py-3 bg-zinc-800/80 border border-white/[0.08] rounded-xl text-white text-sm outline-none focus:border-red-500 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300 block">
                    Valor do serviço (R$)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 text-xs font-medium">R$</span>
                    <input
                      type="text"
                      value={offerPrice}
                      onChange={(e) => setOfferPrice(e.target.value)}
                      placeholder="500,00"
                      className="w-full pl-9 pr-4 py-3 bg-zinc-800/80 border border-white/[0.08] rounded-xl text-red-400 text-sm font-semibold outline-none focus:border-red-500 transition-colors tabular-nums"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs font-medium text-zinc-300 block">
                    Endereço completo
                  </label>
                  <input
                    type="text"
                    value={businessAddress}
                    onChange={(e) => setBusinessAddress(e.target.value)}
                    placeholder="Rua, número, bairro, cidade"
                    className="w-full px-3.5 py-3 bg-zinc-800/80 border border-white/[0.08] rounded-xl text-white text-sm outline-none focus:border-red-500 transition-colors"
                  />
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs font-medium text-zinc-300 block">
                    Detalhes importantes (opcional)
                  </label>
                  <textarea
                    rows={2}
                    value={observation}
                    onChange={(e) => setObservation(e.target.value)}
                    placeholder="Ex: Atendimento 24 horas, entrega grátis, estacionamento no local..."
                    className="w-full px-3.5 py-3 bg-zinc-800/80 border border-white/[0.08] rounded-xl text-white text-sm outline-none focus:border-red-500 transition-colors resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Card 2: Aparência e Cores */}
            <div className="bg-zinc-900 border border-white/[0.08] rounded-2xl p-4 sm:p-6 md:p-8 space-y-6">
              <h2 className="text-lg font-semibold text-white pb-4 border-b border-white/[0.06]">
                Aparência do site
              </h2>

              {/* Modelo */}
              <div className="space-y-2.5">
                <label className="text-xs font-medium text-zinc-300 block">
                  Formato do site
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                  {MODEL_PRESETS.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setSelectedModel(m.id)}
                      className={`p-3.5 rounded-xl border text-left transition-colors ${
                        selectedModel === m.id
                          ? 'bg-red-600/15 border-red-500 text-white'
                          : 'bg-black/30 border-white/[0.06] text-zinc-300 hover:border-white/15'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-white">{m.name}</span>
                        {selectedModel === m.id && <Check size={14} className="text-red-400" />}
                      </div>
                      <p className="text-xs text-zinc-400 leading-snug">{m.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Estilo */}
              <div className="space-y-2.5">
                <label className="text-xs font-medium text-zinc-300 block">
                  Estilo visual
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                  {STYLE_PRESETS.map((s) => {
                    const isSelected = siteStyle === s.id;
                    return (
                      <button
                        key={s.id}
                        onClick={() => setSiteStyle(s.id)}
                        className={`p-3.5 rounded-xl border text-left transition-colors ${
                          isSelected
                            ? 'bg-red-600/15 border-red-500 text-white'
                            : 'bg-black/30 border-white/[0.06] text-zinc-300 hover:border-white/15'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-white">{s.name}</span>
                          {isSelected && <Check size={14} className="text-red-400" />}
                        </div>
                        <p className="text-xs text-zinc-400 leading-snug">{s.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Identidade Visual & Cores (Sem ícone) */}
              <div className="space-y-2.5">
                <label className="text-xs font-medium text-zinc-300 block">
                  Cores do site
                </label>

                <div className="p-4 bg-black/30 border border-white/[0.06] rounded-xl space-y-4">
                  {/* Cor Primária */}
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs text-zinc-400">
                        Cor principal (botões e destaques): <strong className="text-white">{primaryColor}</strong>
                      </span>

                      <div className="flex items-center gap-2">
                        <label className="relative flex items-center gap-2 px-3 py-1.5 bg-zinc-800 border border-white/10 hover:border-white/25 rounded-lg cursor-pointer text-xs font-medium text-zinc-200 transition-colors">
                          <span className="w-3.5 h-3.5 rounded border border-white/30 shrink-0" style={{ backgroundColor: primaryColor }} />
                          <span>Escolher Cor</span>
                          <input
                            type="color"
                            value={primaryColor}
                            onChange={(e) => setPrimaryColor(e.target.value)}
                            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                          />
                        </label>
                        <input
                          type="text"
                          value={primaryColor}
                          onChange={(e) => setPrimaryColor(e.target.value)}
                          placeholder="#ef4444"
                          className="w-20 px-2 py-1.5 bg-zinc-800 border border-white/[0.08] rounded-lg text-xs text-white uppercase font-medium focus:border-red-500 outline-none text-center"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {INDIVIDUAL_COLORS.map(c => (
                        <button
                          key={`p-${c.hex}`}
                          title={c.name}
                          onClick={() => setPrimaryColor(c.hex)}
                          className={`w-6 h-6 rounded-md border-2 transition-transform ${primaryColor === c.hex ? 'border-white scale-110' : 'border-transparent opacity-70 hover:opacity-100'}`}
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Cor Secundária */}
                  <div className="space-y-2.5 pt-3 border-t border-white/[0.06]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs text-zinc-400">
                        Cor secundária (detalhes): <strong className="text-white">{secondaryColor}</strong>
                      </span>

                      <div className="flex items-center gap-2">
                        <label className="relative flex items-center gap-2 px-3 py-1.5 bg-zinc-800 border border-white/10 hover:border-white/25 rounded-lg cursor-pointer text-xs font-medium text-zinc-200 transition-colors">
                          <span className="w-3.5 h-3.5 rounded border border-white/30 shrink-0" style={{ backgroundColor: secondaryColor }} />
                          <span>Escolher Cor</span>
                          <input
                            type="color"
                            value={secondaryColor}
                            onChange={(e) => setSecondaryColor(e.target.value)}
                            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                          />
                        </label>
                        <input
                          type="text"
                          value={secondaryColor}
                          onChange={(e) => setSecondaryColor(e.target.value)}
                          placeholder="#10b981"
                          className="w-20 px-2 py-1.5 bg-zinc-800 border border-white/[0.08] rounded-lg text-xs text-white uppercase font-medium focus:border-red-500 outline-none text-center"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {INDIVIDUAL_COLORS.map(c => (
                        <button
                          key={`s-${c.hex}`}
                          title={c.name}
                          onClick={() => setSecondaryColor(c.hex)}
                          className={`w-6 h-6 rounded-md border-2 transition-transform ${secondaryColor === c.hex ? 'border-white scale-110' : 'border-transparent opacity-70 hover:opacity-100'}`}
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Seções Extras */}
              <div className="space-y-2.5">
                <label className="text-xs font-medium text-zinc-300 block">
                  O que incluir no site
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                  {EXTRA_COMPONENTS.map((extra) => {
                    const isChecked = selectedExtras.includes(extra.id);
                    const Icon = extra.icon;
                    return (
                      <button
                        key={extra.id}
                        onClick={() => {
                          if (isChecked) {
                            setSelectedExtras(selectedExtras.filter(id => id !== extra.id));
                          } else {
                            setSelectedExtras([...selectedExtras, extra.id]);
                          }
                        }}
                        className={`p-3 rounded-xl border text-left transition-colors flex items-center gap-2 ${
                          isChecked
                            ? 'bg-red-600 border-red-500 text-white'
                            : 'bg-black/30 border-white/[0.06] text-zinc-400 hover:border-white/15 hover:text-zinc-200'
                        }`}
                      >
                        <Icon size={14} className="shrink-0" />
                        <span className="text-xs font-medium truncate">
                          {extra.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Card 3: Gerar Site */}
            <div className="bg-zinc-900 border border-white/[0.08] rounded-2xl p-4 sm:p-6 md:p-8 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.06]">
                <div>
                  <h2 className="text-lg font-semibold text-white">
                    Especificação do Projeto
                  </h2>
                  <p className="text-sm text-zinc-400 mt-0.5">
                    Prompt consolidado automaticamente com base nos dados selecionados.
                  </p>
                </div>

                <button
                  onClick={() => {
                    navigator.clipboard.writeText(getPromptText());
                    setCopiedId(999);
                    setTimeout(() => setCopiedId(null), 2000);
                  }}
                  className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-xl text-xs font-medium transition-colors shrink-0 self-start sm:self-auto"
                >
                  {copiedId === 999 ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  <span>{copiedId === 999 ? 'Copiado!' : 'Copiar prompt'}</span>
                </button>
              </div>

              <div className="p-4 sm:p-5 bg-black/40 border border-white/[0.06] rounded-xl text-xs sm:text-sm text-zinc-300 leading-relaxed max-h-[280px] overflow-y-auto custom-scrollbar">
                <p className="whitespace-pre-wrap">{getPromptText()}</p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
                <p className="text-xs text-zinc-400 text-center sm:text-left flex-1">
                  💡 Ao clicar em <strong>Gerar Site</strong>, o prompt é automaticamente copiado para sua área de transferência para colar em <strong>New App</strong>.
                </p>

                <a
                  href="https://aistudio.google.com/app/prompts/new"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    navigator.clipboard.writeText(getPromptText());
                  }}
                  className="w-full sm:w-auto shrink-0 flex items-center justify-center gap-2.5 py-3.5 px-7 bg-red-600 hover:bg-red-500 text-white rounded-xl text-sm font-semibold transition-colors"
                >
                  <Wand2 size={16} />
                  <span>Gerar Site</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </motion.div>
        )}

        {/* STEP 4: MENSAGEM E WHATSAPP */}
        {step === 4 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="space-y-6"
          >
            {/* Company Summary */}
            <div className="bg-zinc-900 border border-white/[0.08] rounded-2xl p-4 sm:p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="space-y-1 min-w-0">
                <span className="text-xs font-medium text-red-400 block">
                  Nome da Empresa
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight truncate">
                  {projectName || `${niche || 'Empresa'} Pro`}
                </h2>
                <p className="text-xs text-zinc-400">
                  {niche || 'Negócio local'}{city ? ` · ${city}` : ''}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <div className="px-3.5 sm:px-4 py-2 sm:py-2.5 bg-black/40 border border-white/[0.06] rounded-xl flex-1 sm:flex-initial">
                  <span className="text-[11px] text-zinc-500 block">Formato</span>
                  <span className="text-xs font-medium text-white">
                    {MODEL_PRESETS.find(m => m.id === selectedModel)?.name}
                  </span>
                </div>
                <div className="px-3.5 sm:px-4 py-2 sm:py-2.5 bg-black/40 border border-white/[0.06] rounded-xl flex-1 sm:flex-initial">
                  <span className="text-[11px] text-zinc-500 block">Valor</span>
                  <span className="text-xs font-semibold text-emerald-400 tabular-nums">
                    R$ {offerPrice || '500,00'}
                  </span>
                </div>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold transition-colors shrink-0"
                  title={businessPhone ? `Conversar com ${businessPhone}` : 'Abrir WhatsApp'}
                >
                  <MessageCircle size={16} />
                  <span>{businessPhone ? `WhatsApp (${businessPhone})` : 'Abrir WhatsApp'}</span>
                </a>
              </div>
            </div>

            {/* Segmented Message Tabs */}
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

            {/* Selected Message */}
            <div className="bg-zinc-900 border border-white/[0.08] rounded-2xl p-4 sm:p-6 md:p-8 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.06]">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {approaches[activeApproach].title}
                  </h3>
                  <p className="text-sm text-zinc-400 mt-0.5">
                    {approaches[activeApproach].description}
                  </p>
                </div>

                <button
                  onClick={() => {
                    navigator.clipboard.writeText(approaches[activeApproach].fullText);
                    setCopiedId(`msg-${activeApproach}`);
                    setTimeout(() => setCopiedId(null), 2000);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors shrink-0 ${
                    copiedId === `msg-${activeApproach}`
                      ? 'bg-emerald-600 text-white'
                      : 'bg-zinc-800 hover:bg-zinc-700 text-white'
                  }`}
                >
                  {copiedId === `msg-${activeApproach}` ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedId === `msg-${activeApproach}` ? 'Copiado!' : 'Copiar abordagem'}</span>
                </button>
              </div>

              <div className="p-5 sm:p-6 bg-black/40 border border-white/[0.06] rounded-xl">
                <p className="text-sm sm:text-[15px] text-zinc-200 leading-relaxed whitespace-pre-wrap">
                  {approaches[activeApproach].fullText}
                </p>
              </div>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2.5"
              >
                <MessageCircle size={18} />
                <span>
                  {businessPhone
                    ? `Enviar no WhatsApp (${businessPhone})`
                    : 'Enviar no WhatsApp'}
                </span>
              </a>
            </div>

            {/* Simple Tips */}
            <div className="bg-zinc-900 border border-white/[0.08] rounded-2xl p-6 space-y-4">
              <h4 className="text-base font-semibold text-white">
                Dicas para fechar a venda
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { title: 'Use o nome da empresa', desc: 'Personalizar a mensagem mostra que você realmente pesquisou o negócio.' },
                  { title: 'Envie o exemplo', desc: 'Mostrar o site funcionando chama atenção antes mesmo de falar de preço.' },
                  { title: 'Explique o retorno', desc: 'Com poucos clientes novos vindos pelo Google, o site já se paga.' },
                  { title: 'Sem complicação', desc: 'Deixe claro que o cliente não precisa entender nada de tecnologia.' },
                  { title: 'Valor único', desc: 'Reforce que é um pagamento único, sem mensalidades presas.' },
                  { title: 'Atendimento rápido', desc: 'Mostre que o site já está quase pronto para ir ao ar hoje mesmo.' }
                ].map((tip, i) => (
                  <div key={i} className="p-4 rounded-xl bg-black/30 border border-white/[0.05] space-y-1">
                    <p className="text-xs font-semibold text-white">{tip.title}</p>
                    <p className="text-xs text-zinc-400 leading-relaxed">{tip.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Step Navigation */}
      <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/[0.08]">
        <button
          onClick={handlePrev}
          disabled={step === 1}
          className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 text-zinc-400 hover:text-white text-xs sm:text-sm font-medium disabled:opacity-0 transition-colors rounded-xl hover:bg-white/[0.05] shrink-0"
        >
          <ArrowLeft size={16} />
          <span>Voltar</span>
        </button>

        <button
          onClick={handleNext}
          disabled={
            (step === 1 && !isStepValid(1)) ||
            (step === 2 && !isStepValid(2)) ||
            (step === 3 && !isStepValid(3))
          }
          className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white px-4 sm:px-6 py-3 rounded-xl font-semibold text-xs sm:text-sm transition-colors disabled:opacity-40 disabled:pointer-events-none"
        >
          <span>
            {step === 1 && 'Avançar para Localização'}
            {step === 2 && 'Avançar para Estrutura'}
            {step === 3 && 'Avançar para Abordagem'}
            {step === 4 && 'Concluir e Salvar'}
          </span>
          <ArrowRight size={16} className="shrink-0" />
        </button>
      </div>
    </div>
  );
};

export default SiteCreator;
