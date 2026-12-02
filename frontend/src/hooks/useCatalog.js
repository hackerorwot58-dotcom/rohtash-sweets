import { useEffect, useState } from 'react';
import { categories as sampleCategories, products as sampleProducts } from '../data/products';
import { api } from '../services/api';

function normalizeProduct(product) {
  return {
    id: String(product._id),
    name: product.name,
    category: product.category?.name || 'Sweets',
    description: product.description,
    ingredients: product.ingredients || '',
    image: product.images?.[0] || '/images/gulab-jamun.jpg',
    variants: (product.weightVariants || []).map((variant) => ({
      weight: variant.weight,
      price: variant.price,
      stock: variant.stock,
    })),
    featured: Boolean(product.featured),
    stock: product.stock || 0,
  };
}

export default function useCatalog() {
  const [catalog, setCatalog] = useState({
    products: sampleProducts,
    categories: sampleCategories,
    loading: true,
    demoMode: false,
  });

  useEffect(() => {
    let active = true;
    api.get('/health')
      .then(({ data: health }) => {
        if (health.database !== 'connected') {
          throw new Error('Database is not connected');
        }
        return Promise.all([api.get('/products'), api.get('/categories')]);
      })
      .then(([productResponse, categoryResponse]) => {
        if (!active) return;
        const apiProducts = productResponse.data.products.map(normalizeProduct).filter((product) => product.variants.length);
        const apiCategories = categoryResponse.data.categories.flatMap((category) => {
            const count = apiProducts.filter((product) => product.category === category.name).length;
            if (!count) return [];
            return {
              id: String(category._id),
              name: category.name,
              count: `${count} ${count === 1 ? 'variety' : 'varieties'}`,
              image: category.image || '/images/kaju-katli.jpg',
            };
          });
        setCatalog({
          products: apiProducts,
          categories: apiCategories,
          loading: false,
          demoMode: false,
        });
      })
      .catch(() => {
        if (active) setCatalog((current) => ({ ...current, loading: false, demoMode: true }));
      });

    return () => { active = false; };
  }, []);

  return catalog;
}
