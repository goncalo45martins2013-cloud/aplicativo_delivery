import { Pizza, ExtraIngredient } from '../contexts/OrderContext';

export const pizzas: Pizza[] = [
  {
    name: "Quatro Queijos",
    ingredients: "Molho, mussarela, provolone, parmesão, gorgonzola",
    price: 20
  },
  {
    name: "Calabresa",
    ingredients: "Molho, mussarela, calabresa, orégano",
    price: 20
  },
  {
    name: "Mussarela",
    ingredients: "Molho, mussarela, orégano, azeitonas",
    price: 25
  },
  {
    name: "Portuguesa",
    ingredients: "Molho, mussarela, presunto, ovo, ervilhas",
    price: 25
  },
  {
    name: "Frango com Catupiry",
    ingredients: "Molho, frango, catupiry, milho",
    price: 20
  }
];

export const extraIngredients: ExtraIngredient[] = [
  { id: 1, name: "Queijo", price: 2 },
  { id: 2, name: "Molho", price: 1 },
  { id: 3, name: "Cheedar", price: 3 },
  { id: 4, name: "Bacon", price: 3 },
  { id: 5, name: "Calabresa", price: 2 }
];
