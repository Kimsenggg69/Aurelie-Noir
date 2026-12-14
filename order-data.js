window.OrderData = {
  drinks: [], taxRate: 0.08, serviceFee: 0, deliveryFee: 100,
  promos: {WELCOME10: 0.1}, soldOut: [], storeHours: {open: 9, close: 18},
  sizes: {Small: {ounces: 8, delta: -25}, Regular: {ounces: 12, delta: 0}, Large: {ounces: 16, delta: 50}},
  milks: {Whole: 0, Oat: 25, Almond: 50, Coconut: 25, None: 0},
  addons: {'Extra espresso shot': 50, 'Vanilla cold foam': 50, 'Whipped cream': 25, 'Coconut jelly': 25, 'Extra matcha': 50},
  init(drinks) {
    this.drinks = drinks.map(drink => {
      const milk = /milk|latte/i.test(drink.ingredients.join(' ') + drink.englishName);
      const defaultMilk = drink.ingredients.includes('oat milk') ? 'Oat' : drink.ingredients.includes('coconut milk') ? 'Coconut' : 'Whole';
      return {...drink, soldOut:this.soldOut.includes(drink.id), cents: drink.price === null ? null : Math.round(drink.price * 100),
        options: {milk: milk && drink.id !== 'cassis-minuit', defaultMilk,
          temperatures: ['chai-epice','lavande-miel','caramel-beurre-sale','creme-de-pistache'].includes(drink.id) ? ['Iced','Hot'] : [drink.temperature]}};
    });
  },
  get(id) { return this.drinks.find(drink => drink.id === id); }
};
