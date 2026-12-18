import { useEffect, useState } from 'react';
import { api } from '../api/client';

export function useProducts({ category, condition, q, sort, subtype }) {
  const [products, setProducts] = useState(undefined);

  useEffect(() => {
    setProducts(undefined);
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (condition) params.set('condition', condition);
    if (q) params.set('q', q);
    if (sort) params.set('sort', sort);
    if (subtype) params.set('subtype', subtype);

    api
      .get(`/api/products?${params.toString()}`)
      .then(setProducts)
      .catch(() => setProducts([]));
  }, [category, condition, q, sort, subtype]);

  return products;
}
