export const DB = {
  load(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : this.defaults(key);
  },

  save(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },

  defaults(key) {
    switch (key) {
      case "warehouse":
        return [
          { name: "Apple", quantity: 50 },
          { name: "Orange", quantity: 30 },
          { name: "Carrot", quantity: 40 },
          { name: "Beetroot", quantity: 25 },
          { name: "Pineapple", quantity: 35 },
          { name: "Mango", quantity: 45 },
          { name: "Strawberry", quantity: 60 },
          { name: "Grapefruit", quantity: 20 },
          { name: "Blueberry", quantity: 30 },
          { name: "Spinach", quantity: 25 },
          { name: "Celery", quantity: 30 },
          { name: "Lemon", quantity: 20 },
          { name: "Ginger", quantity: 15 },
          { name: "Watermelon", quantity: 50 },
          { name: "Pomegranate", quantity: 40 },
          { name: "Water", quantity: 100 }
        ];
      case "readyProducts": return [
          { type: "Apple Juice", amount: 10 },
          { type: "Orange Juice", amount: 15 },
          { type: "Carrot Juice", amount: 5 }];
      case "purchaseOrders": return {};
      default: return [];
    }
  }
};