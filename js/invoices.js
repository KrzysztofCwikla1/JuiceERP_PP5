import { DB } from "./db.js";


export function addPurchaseOrder(missingMaterials) {
  const orders = DB.load("purchaseOrders");
  const order = { ...missingMaterials };

  for (let material in order) {
    if (orders[material]) orders[material] += order[material];
    else orders[material] = order[material];
  }

  DB.save("purchaseOrders", orders);
}

export function receivePurchaseOrders() {
  const orders = DB.load("purchaseOrders");
  const stock = DB.load("warehouse");

  for (let material in orders) {
    const item = stock.find(m => m.name === material);
    if (item) item.quantity += orders[material];
    else stock.push({ name: material, quantity: orders[material] });
  }

  DB.save("warehouse", stock);
  DB.save("purchaseOrders", {});
  return stock;
}

export function getPurchaseOrders() {
  return DB.load("purchaseOrders");
}
