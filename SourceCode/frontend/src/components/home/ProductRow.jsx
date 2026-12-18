import { useEffect, useState } from 'react';
import { Container, Grid, Skeleton, Typography } from '@mui/material';
import ProductCard from '../common/ProductCard';
import { api } from '../../api/client';

export default function ProductRow({ title, query, limit = 6 }) {
  const [products, setProducts] = useState(undefined);

  useEffect(() => {
    api
      .get(`/api/products?${query}`)
      .then((data) => setProducts(data.slice(0, limit)))
      .catch(() => setProducts([]));
  }, [query, limit]);

  if (products && products.length === 0) return null;

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
      <Typography variant="h4" gutterBottom>
        {title}
      </Typography>
      <Grid container spacing={2} sx={{ mt: 1 }}>
        {(products ?? Array.from({ length: limit })).map((product, index) => (
          <Grid key={product?.id ?? index} size={{ xs: 6, sm: 4, md: 2 }}>
            {product ? <ProductCard product={product} /> : <Skeleton variant="rounded" height={260} />}
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
