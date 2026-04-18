import { useNavigate } from 'react-router';
import { useOrder } from '../contexts/OrderContext';
import { pizzas } from '../data/menu';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';

const pizzaImages: Record<string, string> = {
  "Quatro Queijos": "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=400&h=300&fit=crop",
  "Calabresa": "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop",
  "Mussarela": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop",
  "Portuguesa": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop",
  "Frango com Catupiry": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop"
};

export default function MenuScreen() {
  const navigate = useNavigate();
  const { setSelectedPizza } = useOrder();

  const handleSelectPizza = (pizza: typeof pizzas[0]) => {
    setSelectedPizza(pizza);
    navigate('/ingredients');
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
          onClick={() => navigate('/home')}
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
          Escolha seu sabor
        </motion.h2>

        <div className="space-y-4">
          {pizzas.map((pizza, index) => (
            <motion.div
              key={pizza.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.4 }}
              onClick={() => handleSelectPizza(pizza)}
              className="bg-secondary/50 rounded-lg overflow-hidden cursor-pointer hover:bg-secondary/70 transition-colors"
            >
              <img
                src={pizzaImages[pizza.name]}
                alt={pizza.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-white text-xl mb-2">{pizza.name}</h3>
                <p className="text-white/70 text-sm mb-3">{pizza.ingredients}</p>
                <div className="flex items-center justify-between">
                  <span className="text-white text-lg">€{pizza.price}</span>
                  <span className="text-white/60 text-sm">Toque para selecionar</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          onClick={() => navigate('/home')}
          className="w-full bg-white text-black py-3 rounded-lg mt-6 hover:bg-white/90 transition-colors"
        >
          Voltar
        </motion.button>
      </div>
    </div>
  );
}
