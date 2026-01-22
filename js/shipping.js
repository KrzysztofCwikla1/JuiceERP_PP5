import { DB } from "./db.js";

function getReadyProducts() {
  return DB.load("readyProducts");
}

function saveReadyProducts(data) {
  DB.save("readyProducts", data);
}

function generateInvoiceFile(shop, items) {
  const date = new Date().toISOString().split("T")[0];
  let csv = "Sklep,Produkt,Ilość,Data\n";

  items.forEach(i => {
    csv += `${shop},${i.type},${i.amount},${date}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `faktura-${shop}-${date}.csv`;
  a.click();

  URL.revokeObjectURL(url);
}

export function shipProducts(shop, items) {
  const ready = DB.load("readyProducts");

  for (const i of items) {
    const stock = ready.find(p => p.type === i.type);
    if (!stock || stock.amount < i.amount) {
      return { success: false, message: "Brak produktu: " + i.type };
    }
  }

  items.forEach(i => {
    const stock = ready.find(p => p.type === i.type);
    stock.amount -= i.amount;
  });

  DB.save("readyProducts", ready.filter(p => p.amount > 0));

  generateInvoiceFile(shop, items);
  return { success: true };
}

