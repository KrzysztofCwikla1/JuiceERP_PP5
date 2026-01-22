import { DB } from "./db.js";

export const Warehouse = {
  getStock() {
    return DB.load("warehouse");
  },

  addMaterial(name, quantity) {
    const stock = this.getStock();
    const item = stock.find(m => m.name === name);
    if (item) item.quantity += quantity;
    else stock.push({ name, quantity: parseInt(quantity) });
    DB.save("warehouse", stock);
  }
};