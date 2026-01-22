import { DB } from "./db.js";
import { addPurchaseOrder } from "./invoices.js";

let recipesCache = [];

export function setRecipes(recipes) {
  recipesCache = recipes;
}

export function getRecipes() {
  return recipesCache;
}

export function produceJuice(type, amount) {
  const recipeObj = recipesCache.find(r => r.product === type);
  if (!recipeObj) return { success: false, missing: {} };

  const recipe = recipeObj.ingredients;
  const missing = {};
  const currentWarehouse = DB.load("warehouse");

  for (let material in recipe) {
    const needed = recipe[material] * amount;
    const stockItem = currentWarehouse.find(m => m.name === material);
    if (!stockItem || stockItem.quantity < needed) {
      missing[material] = needed - (stockItem ? stockItem.quantity : 0);
    }
  }

  if (Object.keys(missing).length > 0) {
    addPurchaseOrder(missing);
    return { success: false, missing };
  }

  recipeObj.ingredients && Object.keys(recipe).forEach(material => {
    const item = currentWarehouse.find(m => m.name === material);
    item.quantity -= recipe[material] * amount;
  });
  DB.save("warehouse", currentWarehouse);

  const ready = DB.load("readyProducts");
  const existing = ready.find(p => p.type === type);
  if (existing) existing.amount += amount;
  else ready.push({ type, amount });
  DB.save("readyProducts", ready);

  return { success: true };
}

export function initWarehouse() {
  const stock = DB.load("warehouse");
  if (!stock || stock.length === 0) {
    DB.save("warehouse", DB.defaults("warehouse"));
  }
}

export function resetWarehouse() {

  DB.save("warehouse", DB.defaults("warehouse"));
  DB.save("readyProducts", DB.defaults("readyProducts"));
  DB.save("purchaseOrders", DB.defaults("purchaseOrders"));

  console.log("Magazyn i zamówienia zostały zresetowane do ustawień domyślnych.");
}