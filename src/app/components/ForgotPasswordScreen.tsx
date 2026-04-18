import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';

export default function ForgotPasswordScreen() {
  const navigate = useNavigate();
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!email) {
      setError('Digite seu email');
      return;
    }

    const result = await resetPassword(email);
    if (result) {
      setSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } else {
      setError('Email não encontrado');
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <img
            src="/src/imports/image-3.png"
            alt="Martins Pizzaria"
            className="w-32 h-32 mx-auto object-contain mb-4"
          />
          <h2 className="text-white text-2xl mb-2">Recuperar Senha</h2>
          <p className="text-white/70 text-sm">Digite seu email cadastrado</p>
        </div>

        {success ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-green-500/20 border border-green-500/50 rounded-lg p-4 text-center"
          >
            <p className="text-white">
              Senha redefinida com sucesso! Você será redirecionado para o login.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleReset} className="space-y-4">
            <div>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white text-black placeholder-gray-500 outline-none"
              />
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-accent text-sm text-center"
              >
                {error}
              </motion.p>
            )}

            <button
              type="submit"
              className="w-full bg-white text-black py-3 rounded-lg hover:bg-white/90 transition-colors"
            >
              Recuperar Senha
            </button>

            <button
              type="button"
              onClick={() => navigate('/login')}
              className="w-full text-white/80 text-sm underline"
            >
              Voltar para login
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}
