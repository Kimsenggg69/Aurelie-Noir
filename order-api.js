window.OrderAPI = {
  async placeOrder(order) {
    await new Promise(resolve=>setTimeout(resolve, 500));
    if (!navigator.onLine) throw new Error('You appear to be offline. Please try again.');
    return {...order, id: String(Date.now()).slice(-7), placedAt: Date.now()};
  }
};
