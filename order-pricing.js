window.OrderPricing = {
  money(cents) { return new Intl.NumberFormat('en-US', {style:'currency',currency:'USD'}).format(cents / 100); },
  item(item) {
    const drink = OrderData.get(item.drinkId);
    if (!drink || drink.cents === null) return 0;
    const milk = drink.options.milk ? Math.max(0, (OrderData.milks[item.milk] || 0) - (OrderData.milks[drink.options.defaultMilk] || 0)) : 0;
    return (drink.cents + OrderData.sizes[item.size].delta + milk + item.addons.reduce((total, name) => total + OrderData.addons[name], 0)) * item.quantity;
  },
  totals(items, promo, delivery) {
    const subtotal=items.reduce((sum,item)=>sum+this.item(item),0);
    const discount=Math.round(subtotal*(OrderData.promos[promo] || 0));
    const tax=Math.round((subtotal-discount)*OrderData.taxRate);
    const fee=delivery ? OrderData.deliveryFee : 0;
    return {subtotal,discount,tax,fee,total:subtotal-discount+tax+fee+OrderData.serviceFee};
  }
};
