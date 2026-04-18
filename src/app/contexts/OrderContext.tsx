import { createContext, useContext, useState, ReactNode } from 'react';

export interface Pizza {
  name: string;
  ingredients: string;
  price: number;
}

export interface ExtraIngredient {
  id: number;
  name: string;
  price: number;
}

interface OrderContextType {
  selectedPizza: Pizza | null;
  setSelectedPizza: (pizza: Pizza | null) => void;
  selectedExtras: ExtraIngredient[];
  addExtra: (extra: ExtraIngredient) => void;
  removeExtra: (id: number) => void;
  clearExtras: () => void;
  getTotalPrice: () => number;
  clearOrder: () => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [selectedPizza, setSelectedPizza] = useState<Pizza | null>(null);
  const [selectedExtras, setSelectedExtras] = useState<ExtraIngredient[]>([]);

  const addExtra = (extra: ExtraIngredient) => {
    if (!selectedExtras.find(e => e.id === extra.id)) {
      setSelectedExtras([...selectedExtras, extra]);
    }
  };

  const removeExtra = (id: number) => {
    setSelectedExtras(selectedExtras.filter(e => e.id !== id));
  };

  const clearExtras = () => {
    setSelectedExtras([]);
  };

  const getTotalPrice = () => {
    const pizzaPrice = selectedPizza?.price || 0;
    const extrasPrice = selectedExtras.reduce((total, extra) => total + extra.price, 0);
    return pizzaPrice + extrasPrice;
  };

  const clearOrder = () => {
    setSelectedPizza(null);
    setSelectedExtras([]);
  };

  return (
    <OrderContext.Provider value={{
      selectedPizza,
      setSelectedPizza,
      selectedExtras,
      addExtra,
      removeExtra,
      clearExtras,
      getTotalPrice,
      clearOrder
    }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
}
