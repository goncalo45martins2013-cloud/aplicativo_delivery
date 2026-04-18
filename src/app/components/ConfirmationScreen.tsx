import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useOrder } from '../contexts/OrderContext';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function ConfirmationScreen() {
  const navigate = useNavigate();
  const { selectedPizza, selectedExtras, getTotalPrice, clearOrder } = useOrder();

  useEffect(() => {
    if (!selectedPizza) {
      navigate('/menu');
    }
  }, [selectedPizza, navigate]);

  if (!selectedPizza) {
    return null;
  }

  const total = getTotalPrice();

  const handleNewOrder = () => {
    clearOrder();
    navigate('/home');
  };

  const handleWhatsApp = () => {
    const phoneNumber = '5511999999999';

    let message = `*Novo Pedido - Martins Pizzaria*\n\n`;
    message += `Pizza: ${selectedPizza.name}\n`;
    message += `Ingredientes base: ${selectedPizza.ingredients}\n\n`;

    if (selectedExtras.length > 0) {
      message += `*Ingredientes Adicionais:*\n`;
      selectedExtras.forEach(extra => {
        message += `• ${extra.name} (+€${extra.price})\n`;
      });
      message += `\n`;
    }

    message += `*Total: €${total}*\n\n`;
    message += `Pagamento na entrega`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", duration: 0.6 }}
        className="text-center mb-8"
      >
        <CheckCircle2 size={120} className="text-white mx-auto mb-6" />

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-white text-3xl mb-3"
        >
          Pedido Confirmado!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-white/80 text-lg"
        >
          Seu pedido foi registrado com sucesso
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="w-full max-w-md bg-white rounded-lg p-6 mb-8"
      >
        <h3 className="text-gray-800 text-lg mb-4 pb-3 border-b border-gray-200">
          Resumo do Pedido
        </h3>

        <div className="space-y-2 mb-4">
          <div className="flex justify-between">
            <span className="text-gray-700">{selectedPizza.name}</span>
            <span className="text-gray-700">€{selectedPizza.price}</span>
          </div>

          {selectedExtras.map((extra) => (
            <div key={extra.id} className="flex justify-between text-sm">
              <span className="text-gray-600">+ {extra.name}</span>
              <span className="text-gray-600">€{extra.price}</span>
            </div>
          ))}
        </div>

        <div className="border-t-2 border-gray-300 pt-3 mt-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-800 text-xl">Total</span>
            <span className="text-gray-800 text-2xl">€{total}</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="w-full max-w-md space-y-3"
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleWhatsApp}
          className="w-full bg-white text-black py-4 rounded-lg text-lg hover:bg-white/90 transition-colors"
        >
          Enviar pedido via WhatsApp
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleNewOrder}
          className="w-full bg-white text-gray-800 py-4 rounded-lg text-lg hover:bg-white/90 transition-colors"
        >
          Fazer novo pedido
        </motion.button>

        <motion.p
          className="text-white/60 text-center text-sm mt-4"
        >
          Tempo estimado de entrega: 30-40 minutos
        </motion.p>
      </motion.div>
    </div>
  );
}
