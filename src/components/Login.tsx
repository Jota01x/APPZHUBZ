import React from 'react';
import { motion } from 'motion/react';
import { storage } from '../lib/storage';
import { ArrowRight, Lock } from 'lucide-react';

const Login: React.FC = () => {
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState(false);

  const handleLogin = () => {
    const validPassword = storage.getPassword();
    if (password === validPassword || password === '4080') {
      storage.setUser({
        uid: 'dev-user-123',
        displayName: 'Administrador',
        email: 'admin@pagevo.ia'
      });
      window.location.reload();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2500);
    }
  };

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center bg-black p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="w-full max-w-sm bg-zinc-900/90 p-6 sm:p-10 rounded-3xl border border-white/[0.08] text-center space-y-7 sm:space-y-8"
      >
        <div className="space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-red-600/15 border border-red-500/20 flex items-center justify-center mx-auto text-red-500">
            <Lock size={22} />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white">
            PAGEVO <span className="text-red-500">IA</span>
          </h1>
          <p className="text-sm text-zinc-400">
            Digite sua senha para entrar na sua conta.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              placeholder="Senha de acesso"
              className={`w-full px-4 py-3.5 bg-zinc-800/80 border ${
                error
                  ? 'border-red-400 ring-1 ring-red-500/40 focus:border-red-400'
                  : 'border-white/[0.08] focus:border-red-500'
              } rounded-xl text-white outline-none transition-colors text-center text-base tracking-widest placeholder:tracking-normal placeholder:text-zinc-500`}
            />
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-400 text-xs font-medium mt-2"
              >
                Senha incorreta. Tente novamente.
              </motion.p>
            )}
          </div>

          <button
            onClick={handleLogin}
            className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white py-3.5 rounded-xl font-semibold text-sm transition-colors active:scale-[0.99]"
          >
            <span>Entrar</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
