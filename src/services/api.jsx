import products from "../data/products";

const cache = {};

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function timeout(ms) {
  return new Promise((_, reject) =>
    setTimeout(() => reject(new Error("Tempo limite excedido")), ms)
  );
}

export async function getProductsByCategory(category, force = false) {
  if (!navigator.onLine) {
    throw new Error("Sem internet");
  }

  if (!force && cache[category]) {
    return cache[category];
  }

  await Promise.race([
    delay(1200),
    timeout(5000)
  ]);

  const data = products.filter(p => p.category === category);
  cache[category] = data;

  return data;
}

export async function getProductById(id) {
  await delay(800);

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    throw new Error("Produto não encontrado");
  }

  return product;
}
