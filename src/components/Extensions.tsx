import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, MessageCircle, Webhook, Plus, Trash2, Copy, Check, ExternalLink, X } from 'lucide-react';
import { storage } from '../lib/storage';
import { View } from '../types';

interface ExtensionsProps {
  setView?: (view: View) => void;
}

const Extensions: React.FC<ExtensionsProps> = () => {
  const [webhooks, setWebhooks] = useState<{ id: string; name: string; url: string }[]>([]);
  const [showAddWebhook, setShowAddWebhook] = useState(false);
  const [newWebhookName, setNewWebhookName] = useState('');
  const [newWebhookUrl, setNewWebhookUrl] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setWebhooks(storage.getWebhooks());
  }, []);

  const extensions = [
    {
      title: 'Netlify',
      desc: 'Site gratuito para publicar suas páginas na internet com segurança e rapidez.',
      icon: Globe,
      buttonText: 'Abrir Netlify',
      url: 'https://www.netlify.com/'
    },
    {
      title: 'WA Web Sender',
      desc: 'Ferramenta para organizar e enviar mensagens pelo WhatsApp Web.',
      icon: MessageCircle,
      buttonText: 'Acessar ferramenta',
      url: 'https://wawebsender.com/br'
    },
    {
      title: 'Conexões Externas',
      desc: 'Conecte seus dados com outros aplicativos usando um link de integração.',
      icon: Webhook,
      buttonText: 'Adicionar conexão',
      isTool: true
    },
  ];

  const addWebhook = () => {
    if (newWebhookName.trim() && newWebhookUrl.trim()) {
      storage.saveWebhook({
        name: newWebhookName.trim(),
        url: newWebhookUrl.trim()
      });
      setWebhooks(storage.getWebhooks());
    }
    setShowAddWebhook(false);
    setNewWebhookName('');
    setNewWebhookUrl('');
  };

  const removeWebhook = (id: string) => {
    storage.removeWebhook(id);
    setWebhooks(webhooks.filter(w => w.id !== id));
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-8 pb-16">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Ferramentas úteis
        </h1>
        <p className="text-sm text-zinc-400 mt-1">
          Serviços recomendados para colocar seus sites no ar e atender clientes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {extensions.map((ext) => {
          const Icon = ext.icon;
          return (
            <div
              key={ext.title}
              className="p-5 sm:p-6 bg-zinc-900 border border-white/[0.08] rounded-2xl flex flex-col justify-between gap-5 sm:gap-6"
            >
              <div className="space-y-4">
                <div className="w-11 h-11 bg-zinc-800 rounded-xl flex items-center justify-center text-red-500">
                  <Icon size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-white">{ext.title}</h2>
                  <p className="text-sm text-zinc-400 mt-1 leading-relaxed">{ext.desc}</p>
                </div>
              </div>

              {ext.url ? (
                <a
                  href={ext.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-semibold transition-colors"
                >
                  <span>{ext.buttonText}</span>
                  <ExternalLink size={14} />
                </a>
              ) : (
                <button
                  onClick={() => setShowAddWebhook(true)}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl text-xs font-semibold transition-colors"
                >
                  <Plus size={14} />
                  <span>{ext.buttonText}</span>
                </button>
              )}
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {showAddWebhook && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="bg-zinc-900 border border-white/10 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl"
            >
              <div className="px-6 py-4 border-b border-white/[0.08] flex justify-between items-center">
                <h3 className="text-base font-semibold text-white">Nova conexão</h3>
                <button onClick={() => setShowAddWebhook(false)} className="text-zinc-400 hover:text-white p-1">
                  <X size={18} />
                </button>
              </div>

              <div className="p-6 space-y-5">
                <div className="p-4 bg-black/40 border border-white/[0.06] rounded-xl space-y-2">
                  <span className="text-xs font-medium text-zinc-400 block">Seu link de integração</span>
                  <div className="flex items-center gap-2">
                    <p className="text-xs text-zinc-300 truncate flex-1 font-mono">
                      https://api.pagevo.ia/v1/webhook/7f3e82b1-9c4d-4e5b-a6f9-0d21a8c3
                    </p>
                    <button
                      onClick={() => copyToClipboard('https://api.pagevo.ia/v1/webhook/7f3e82b1-9c4d-4e5b-a6f9-0d21a8c3', 'pagevo-link')}
                      className="p-1.5 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-400 hover:text-white"
                      title="Copiar link"
                    >
                      {copiedId === 'pagevo-link' ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300 block">Nome da conexão</label>
                    <input
                      type="text"
                      value={newWebhookName}
                      onChange={(e) => setNewWebhookName(e.target.value)}
                      placeholder="Ex: Planilha de clientes"
                      className="w-full px-3.5 py-2.5 bg-zinc-800/80 border border-white/[0.08] rounded-xl text-sm text-white focus:border-red-500 outline-none placeholder:text-zinc-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300 block">Link (URL)</label>
                    <input
                      type="text"
                      value={newWebhookUrl}
                      onChange={(e) => setNewWebhookUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full px-3.5 py-2.5 bg-zinc-800/80 border border-white/[0.08] rounded-xl text-sm text-white focus:border-red-500 outline-none placeholder:text-zinc-500"
                    />
                  </div>

                  <button
                    onClick={addWebhook}
                    className="w-full py-3 bg-red-600 hover:bg-red-500 text-white rounded-xl text-sm font-semibold transition-colors"
                  >
                    Salvar conexão
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {webhooks.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-zinc-300">Conexões salvas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {webhooks.map((webhook) => (
              <div
                key={webhook.id}
                className="p-4 bg-zinc-900 border border-white/[0.08] rounded-xl flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 bg-red-600/15 rounded-lg flex items-center justify-center text-red-400 shrink-0">
                    <Webhook size={16} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-medium text-white text-sm truncate">{webhook.name}</h4>
                    <p className="text-xs text-zinc-500 truncate">{webhook.url}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => copyToClipboard(webhook.url, webhook.id)}
                    className="p-2 bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors"
                    title="Copiar link"
                  >
                    {copiedId === webhook.id ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  </button>
                  <button
                    onClick={() => removeWebhook(webhook.id)}
                    className="p-2 bg-zinc-800 rounded-lg text-zinc-400 hover:text-red-400 transition-colors"
                    title="Remover"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Extensions;
