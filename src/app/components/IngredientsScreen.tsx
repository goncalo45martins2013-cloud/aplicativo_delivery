import { useNavigate } from 'react-router';
import { useOrder } from '../contexts/OrderContext';
import { extraIngredients } from '../data/menu';
import { motion } from 'motion/react';
import { ArrowLeft, Plus, Check } from 'lucide-react';

export default function IngredientsScreen() {
  const navigate = useNavigate();
  const { selectedPizza, selectedExtras, addExtra, removeExtra } = useOrder();

  if (!selectedPizza) {
    navigate('/menu');
    return null;
  }

  const isSelected = (id: number) => selectedExtras.some(e => e.id === id);

  const toggleExtra = (extra: typeof extraIngredients[0]) => {
    if (isSelected(extra.id)) {
      removeExtra(extra.id);
    } else {
      addExtra(extra);
    }
  };

  const handleContinue = () => {
    navigate('/summary');
  };

  const handleSkip = () => {
    navigate('/summary');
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
          onClick={() => navigate('/menu')}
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
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-6"
        >
          <h2 className="text-white text-2xl mb-2">Pizza {selectedPizza.name}</h2>
          <p className="text-white/70 text-sm">Gostaria de adicionar ingredientes extras?</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-secondary/30 rounded-lg p-4 mb-6"
        >
          <h3 className="text-white text-sm mb-2">Ingredientes Adicionais</h3>
          <div className="space-y-3">
            {extraIngredients.map((extra, index) => (
              <motion.div
                key={extra.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                onClick={() => toggleExtra(extra)}
                className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${
                  isSelected(extra.id)
                    ? 'bg-white text-gray-800'
                    : 'bg-white/10 text-white hover:bg-white/30'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    isSelected(extra.id) ? 'border-gray-800 bg-gray-800' : 'border-white'
                  }`}>
                    {isSelected(extra.id) && <Check size={16} className="text-white" />}
                  </div>
                  <span>{extra.name}</span>
                </div>
                <span>+€{extra.price}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {selectedExtras.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-accent/20 border border-accent/50 rounded-lg p-4 mb-6"
          >
            <p className="text-white text-sm">
              {selectedExtras.length} ingrediente{selectedExtras.length > 1 ? 's' : ''} selecionado{selectedExtras.length > 1 ? 's' : ''}
            </p>
          </motion.div>
        )}

        <div className="space-y-3">
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleContinue}
            className="w-full bg-white text-gray-800 py-4 rounded-lg hover:bg-white/90 transition-colors"
          >
            Continuar
          </motion.button>

          {selectedExtras.length === 0 && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              onClick={handleSkip}
              className="w-full bg-transparent border-2 border-white text-white py-4 rounded-lg hover:bg-white/10 transition-colors"
            >
              Pular esta etapa
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
}
