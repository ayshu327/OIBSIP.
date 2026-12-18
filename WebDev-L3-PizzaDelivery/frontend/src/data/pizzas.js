export const pizzas = [
  {
    id: 1,
    name: 'Margherita Classica',
    type: 'Veg',
    bake: 14,
    toppings: 'Tomato · Mozzarella',
    description:
      'Classic thin crust topped with tomato sauce and melted mozzarella, baked hot in the wood-fired oven.',
    recipe: { base: 'Thin Crust', sauce: 'Tomato', cheese: 'Mozzarella', veggies: [] },
    image: '/pizzas/margherita.jpg',
  },
  {
    id: 2,
    name: 'Pepperoni & Wild Hot Honey',
    type: 'Non-Veg',
    bake: 16,
    toppings: 'Cupped Pepperoni · Provolone · Chili Honey',
    description:
      'Crispy cupped artisanal pepperoni over smoky Calabrian arrabbiata and aged provolone, finished with wildflower chili honey and fresh oregano.',
    recipe: null,
    image: '/pizzas/pepperoni.jpg',
  },
  {
    id: 3,
    name: 'Truffle Wild Mushroom',
    type: 'Veg',
    bake: 16,
    toppings: 'Mushroom · White Garlic · Parmesan',
    description:
      'Thick crust with a white garlic sauce, seared mushrooms and shaved parmesan.',
    recipe: { base: 'Thick Crust', sauce: 'White Garlic', cheese: 'Parmesan', veggies: ['Mushroom'] },
    image: '/pizzas/truffle.jpg',
  },
  {
    id: 4,
    name: 'Mediterranean Garden',
    type: 'Veg',
    bake: 15,
    toppings: 'Capsicum · Olives · Onion',
    description:
      'Whole-wheat crust layered with tomato sauce, mozzarella, capsicum, olives and onion.',
    recipe: { base: 'Whole Wheat', sauce: 'Tomato', cheese: 'Mozzarella', veggies: ['Capsicum', 'Olives', 'Onion'] },
    image: '/pizzas/garden.jpg',
  },
  {
    id: 5,
    name: 'Genovese Pesto & Burrata',
    type: 'Veg',
    bake: 15,
    toppings: 'Pesto · Mozzarella · Olives',
    description:
      'Thin crust with vibrant basil pesto, melted mozzarella and olives.',
    recipe: { base: 'Thin Crust', sauce: 'Pesto', cheese: 'Mozzarella', veggies: ['Olives'] },
    image: '/pizzas/pesto.jpg',
  },
]