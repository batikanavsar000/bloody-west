import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Container,
  Grid,
  IconButton,
  Link,
  Skeleton,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { api } from '../api/client';
import { useCart } from '../context/CartContext';
import ProductImage from '../components/common/ProductImage';
import AskTheSheriff from '../components/product/AskTheSheriff';
import { formatPrice } from '../utils/format';

export default function ProductDetail() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(undefined);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setProduct(undefined);
    setNotFound(false);
    setQuantity(1);
    api
      .get(`/api/products/${id}`)
      .then(setProduct)
      .catch(() => setNotFound(true));
  }, [id]);

  if (notFound) {
    return (
      <Container maxWidth="sm" sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h5" gutterBottom>
          We couldn't find that product.
        </Typography>
        <Button component={RouterLink} to="/shop" variant="contained" sx={{ mt: 2 }}>
          Browse the store
        </Button>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Skeleton variant="rounded" height={400} />
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <Skeleton width="60%" height={40} />
            <Skeleton width="30%" height={40} />
            <Skeleton height={100} />
          </Grid>
        </Grid>
      </Container>
    );
  }

  const outOfStock = product.stock <= 0;

  function handleAddToCart() {
    addItem({ id: product.id, name: product.name, price: product.price, imageUrl: product.imageUrl }, quantity);
    setAdded(true);
  }

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      <Breadcrumbs sx={{ mb: 3 }}>
        <Link component={RouterLink} to="/" underline="hover" color="inherit">
          Home
        </Link>
        <Link
          component={RouterLink}
          to={`/category/${product.category.slug}`}
          underline="hover"
          color="inherit"
        >
          {product.category.name}
        </Link>
        <Typography color="text.primary">{product.name}</Typography>
      </Breadcrumbs>

      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Box sx={{ borderRadius: 2, overflow: 'hidden' }}>
            <ProductImage src={product.imageUrl} alt={product.name} sx={{ aspectRatio: '1 / 1' }} />
          </Box>
        </Grid>

        <Grid size={{ xs: 12, md: 7 }}>
          <Chip
            label={product.secondHand ? `Second-hand · ${product.condition.toLowerCase()}` : 'New'}
            size="small"
            color={product.secondHand ? 'secondary' : 'primary'}
            sx={{ mb: 1.5, textTransform: 'capitalize' }}
          />

          <Typography variant="h4" gutterBottom>
            {product.name}
          </Typography>

          <Stack direction="row" spacing={2} sx={{ alignItems: 'baseline', mb: 2 }}>
            <Typography variant="h4" sx={{ fontFamily: '"Anton", sans-serif' }}>
              {formatPrice(product.price)}
            </Typography>
            {product.oldPrice && (
              <Typography
                variant="h6"
                color="text.secondary"
                sx={{ textDecoration: 'line-through', fontWeight: 400 }}
              >
                {formatPrice(product.oldPrice)}
              </Typography>
            )}
          </Stack>

          {outOfStock ? (
            <Alert severity="warning" sx={{ mb: 2, maxWidth: 320 }}>
              Out of stock
            </Alert>
          ) : product.stock <= 2 ? (
            <Alert severity="info" sx={{ mb: 2, maxWidth: 320 }}>
              Only {product.stock} left!
            </Alert>
          ) : null}

          <Stack direction="row" spacing={2} sx={{ alignItems: 'center', mb: 3 }}>
            <Stack direction="row" sx={{ border: 1, borderColor: 'divider', borderRadius: 1 }}>
              <IconButton
                size="small"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={outOfStock}
                aria-label="Decrease quantity"
              >
                <RemoveIcon fontSize="small" />
              </IconButton>
              <TextField
                value={quantity}
                size="small"
                variant="standard"
                slotProps={{
                  htmlInput: { style: { textAlign: 'center', width: 32 }, readOnly: true },
                  input: { disableUnderline: true },
                }}
              />
              <IconButton
                size="small"
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                disabled={outOfStock}
                aria-label="Increase quantity"
              >
                <AddIcon fontSize="small" />
              </IconButton>
            </Stack>

            <Button
              variant="contained"
              size="large"
              disabled={outOfStock}
              onClick={handleAddToCart}
            >
              {outOfStock ? 'Out of stock' : 'Add to cart'}
            </Button>
          </Stack>

          <Typography variant="body1" color="text.secondary">
            {product.description}
          </Typography>
        </Grid>
      </Grid>

      <AskTheSheriff productId={product.id} />

      <Snackbar
        open={added}
        autoHideDuration={2500}
        onClose={() => setAdded(false)}
        message={`${product.name} added to cart`}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </Container>
  );
}
