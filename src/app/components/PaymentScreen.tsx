import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useOrder } from '../contexts/OrderContext';
import { motion } from 'motion/react';
import { ArrowLeft, Banknote, CreditCard } from 'lucide-react';

type PaymentMethod = 'dinheiro' | 'cartao';

export default function PaymentScreen() {
  const navigate = useNavigate();
  const { selectedPizza, getTotalPrice } = useOrder();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(null);
  const [needChange, setNeedChange] = useState(false);
  const [changeAmount, setChangeAmount] = useState('');
  const [address, setAddress] = useState('');

  if (!selectedPizza) {
    navigate('/menu');
    return null;
  }

  const total = getTotalPrice();

  const handleConfirm = () => {
    if (!paymentMethod || !address) {
      alert('Por favor, selecione a forma de pagamento e informe o endereço de entrega');
      return;
    }

    if (paymentMethod === 'dinheiro' && needChange && !changeAmount) {
      alert('Por favor, informe o valor para troco');
      return;
    }

    navigate('/confirmation');
  };

  return (
    <div className="min-h-screen bg-background pb-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 bg-background z-10 px-6 py-4 flex items-center gap-4"
      >
        <button
          onClick={() => navigate('/summary')}
          className="text-white p-2 hover:bg-white/20 rounded-lg transition-colors"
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
          Forma de Pagamento
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4 mb-6"
        >
          <div
            onClick={() => setPaymentMethod('dinheiro')}
            className={`p-4 rounded-lg cursor-pointer transition-all ${
              paymentMethod === 'dinheiro'
                ? 'bg-white text-black'
                : 'bg-white/10 text-white hover:bg-white/30'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                paymentMethod === 'dinheiro' ? 'border-gray-800 bg-gray-800' : 'border-white'
              }`}>
                {paymentMethod === 'dinheiro' && (
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                )}
              </div>
              <Banknote size={24} />
              <span className="text-lg">Dinheiro</span>
            </div>
          </div>

          {paymentMethod === 'dinheiro' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="bg-white/10 rounded-lg p-4 space-y-3"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="needChange"
                  checked={needChange}
                  onChange={(e) => setNeedChange(e.target.checked)}
                  className="w-5 h-5"
                />
                <label htmlFor="needChange" className="text-white">
                  Precisa de troco?
                </label>
              </div>

              {needChange && (
                <input
                  type="number"
                  placeholder="Valor para troco (€)"
                  value={changeAmount}
                  onChange={(e) => setChangeAmount(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-white text-black placeholder-gray-500 outline-none"
                />
              )}
            </motion.div>
          )}

          <div
            onClick={() => setPaymentMethod('cartao')}
            className={`p-4 rounded-lg cursor-pointer transition-all ${
              paymentMethod === 'cartao'
                ? 'bg-white text-black'
                : 'bg-white/10 text-white hover:bg-white/30'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                paymentMethod === 'cartao' ? 'border-gray-800 bg-gray-800' : 'border-white'
              }`}>
                {paymentMethod === 'cartao' && (
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                )}
              </div>
              <CreditCard size={24} />
              <span className="text-lg">Cartão (na entrega)</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-6"
        >
          <label className="text-white text-sm mb-2 block">Endereço de Entrega</label>
          <textarea
            placeholder="Rua, número, complemento, bairro, cidade..."
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            rows={4}
            className="w-full px-4 py-3 rounded-lg bg-white text-black placeholder-gray-500 outline-none resize-none"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-lg p-4 mb-6"
        >
          <div className="flex justify-between items-center">
            <span className="text-black text-lg">Total do Pedido:</span>
            <span className="text-black text-2xl">€{total}</span>
          </div>
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleConfirm}
          className="w-full bg-white text-black py-4 rounded-lg text-lg hover:bg-white/90 transition-colors"
        >
          Finalizar Pedido
        </motion.button>
      </div>
    </div>
  );
}
