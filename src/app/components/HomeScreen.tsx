import { useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';

export default function HomeScreen() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleWhatsApp = () => {
    const phoneNumber = '5511999999999';
    const message = 'Olá! Gostaria de falar com um atendente.';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-between px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md text-center"
      >
        <img
          src="/src/imports/image-3.png"
          alt="Martins Pizzaria"
          className="w-40 h-40 mx-auto object-contain mb-6"
        />
        <h1 className="text-white text-2xl mb-2">Seja Bem-vindo</h1>
        {user && (
          <p className="text-white/80 text-lg">{user.name}</p>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="w-full max-w-md space-y-4 flex-1 flex flex-col justify-center"
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/menu')}
          className="w-full bg-white text-black py-4 rounded-lg text-lg hover:bg-white/90 transition-colors shadow-lg"
        >
          Fazer pedido
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleWhatsApp}
          className="w-full bg-white text-black py-4 rounded-lg text-lg hover:bg-white/90 transition-colors shadow-lg"
        >
          Falar com atendente
        </motion.button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="w-full max-w-md"
      >
        <button
          onClick={logout}
          className="w-full bg-white text-black py-3 rounded-lg text-sm hover:bg-white/90 transition-colors"
        >
          Sair
        </button>
      </motion.div>
    </div>
  );
}
