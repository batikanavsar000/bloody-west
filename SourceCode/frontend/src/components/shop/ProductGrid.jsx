import { Box, Grid, Skeleton, Typography } from '@mui/material';
import ProductCard from '../common/ProductCard';

export default function ProductGrid({ products, onHoverProduct }) {
  if (products && products.length === 0) {
    return (
      <Box sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h6" gutterBottom>
          No products found.
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Try a different category, condition or search term.
        </Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={2}>
      {(products ?? Array.from({ length: 8 })).map((product, index) => (
        <Grid key={product?.id ?? index} size={{ xs: 6, sm: 4, md: 3 }}>
          {product ? (
            <ProductCard product={product} onHover={onHoverProduct} />
          ) : (
            <Skeleton variant="rounded" height={280} />
          )}
        </Grid>
      ))}
    </Grid>
  );
}
