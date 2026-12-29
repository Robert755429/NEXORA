import { demoStore } from '../models/demoStore.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';

export function getProducts(req, res) {
  const search = String(req.query.search || '').toLowerCase().trim();
  const category = String(req.query.category || 'Tutti');
  const userFavs = demoStore.favorites[req.user?.id] || [];

  let items = demoStore.products;
  if (category && category !== 'Tutti') {
    items = items.filter((p) => p.category === category);
  }
  if (search) {
    items = items.filter(
      (p) =>
        p.title.toLowerCase().includes(search) ||
        p.description.toLowerCase().includes(search)
    );
  }

  return sendSuccess(res, {
    products: items.map((p) => ({ ...p, isFavorite: userFavs.includes(p.id) }))
  });
}

export function getProductById(req, res) {
  const product = demoStore.products.find((p) => p.id === req.params.id);
  if (!product) return sendError(res, 'Prodotto non trovato', 404);
  const userFavs = demoStore.favorites[req.user?.id] || [];
  return sendSuccess(res, { product: { ...product, isFavorite: userFavs.includes(product.id) } });
}

export function toggleFavorite(req, res) {
  const productId = req.params.id;
  const exists = demoStore.products.some((p) => p.id === productId);
  if (!exists) return sendError(res, 'Prodotto non trovato', 404);

  const list = (demoStore.favorites[req.user.id] = demoStore.favorites[req.user.id] || []);
  const idx = list.indexOf(productId);
  if (idx === -1) list.push(productId);
  else list.splice(idx, 1);

  return sendSuccess(res, { favorites: list, isFavorite: idx === -1 });
}
