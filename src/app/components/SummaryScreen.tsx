import { useNavigate } from 'react-router';
import { useOrder } from '../contexts/OrderContext';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';

export default function SummaryScreen() {
  const navigate = useNavigate();
  const { selectedPizza, selectedExtras, getTotalPrice } = useOrder();

  if (!selectedPizza) {
    navigate('/menu');
    return null;
  }

  const total = getTotalPrice();

  return (
    <div className="min-h-screen bg-background pb-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 bg-background z-10 px-6 py-4 flex items-center gap-4"
      >
        <button
          onClick={() => navigate('/ingredients')}
          className="text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <img
          src="/src/imports/image-3.png"
          alt="Martins"
          className="w-16 h-16 object-contain"
        />
      </motion.div>

      <div className="px-6">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-white text-2xl text-center mb-6"
        >
          Resumo do Pedido
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-lg p-6 mb-6"
        >
          <h3 className="text-black text-xl mb-4 pb-3 border-b border-gray-200">
            Seu Pedido
          </h3>

          <div className="space-y-3 mb-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-black">{selectedPizza.name}</p>
                <p className="text-gray-500 text-sm">{selectedPizza.ingredients}</p>
              </div>
              <p className="text-black">€{selectedPizza.price}</p>
            </div>

            {selectedExtras.length > 0 && (
              <>
                <div className="border-t border-gray-200 pt-3">
                  <p className="text-gray-600 text-sm mb-2">Ingredientes Adicionais:</p>
                  {selectedExtras.map((extra) => (
                    <div key={extra.id} className="flex justify-between text-sm mb-1">
                      <p className="text-gray-700">+ {extra.name}</p>
                      <p className="text-gray-700">€{extra.price}</p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="border-t-2 border-gray-300 pt-4 mt-4">
            <div className="flex justify-between items-center">
              <p className="text-black text-xl">TOTAL</p>
              <p className="text-black text-2xl">€{total}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-accent/20 border border-accent/50 rounded-lg p-4 mb-6"
        >
          <p className="text-white text-sm text-center">
            Pagamento na entrega
          </p>
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/payment')}
          className="w-full bg-white text-black py-4 rounded-lg text-lg hover:bg-white/90 transition-colors"
        >
          Continuar para Pagamento
        </motion.button>
      </div>
    </div>
  );
}
