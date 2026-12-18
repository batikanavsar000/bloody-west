import { Box, Card, CardContent, Chip, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import { Link as RouterLink } from 'react-router-dom';
import ProductImage from './ProductImage';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/format';

export default function ProductCard({ product, onHover }) {
  const { addItem } = useCart();
  const outOfStock = product.stock <= 0;

  function handleAddToCart(event) {
    event.preventDefault();
    addItem({ id: product.id, name: product.name, price: product.price, imageUrl: product.imageUrl });
  }

  return (
    <Card
      component={RouterLink}
      to={`/product/${product.id}`}
      onMouseEnter={() => onHover?.(product)}
      onMouseLeave={() => onHover?.(null)}
      onFocus={() => onHover?.(product)}
      onBlur={() => onHover?.(null)}
      sx={{
        display: 'block',
        textDecoration: 'none',
        color: 'inherit',
        border: 1,
        borderColor: 'divider',
        transition: 'transform 0.15s, border-color 0.15s',
        '&:hover': { transform: 'translateY(-2px)', borderColor: 'primary.main' },
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <ProductImage src={product.imageUrl} alt={product.name} />
        <Chip
          label={product.secondHand ? `Second-hand · ${product.condition.toLowerCase()}` : 'New'}
          size="small"
          color={product.secondHand ? 'secondary' : 'primary'}
          sx={{ position: 'absolute', top: 8, left: 8, textTransform: 'capitalize' }}
        />
      </Box>

      <CardContent>
        <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5 }} noWrap>
          {product.name}
        </Typography>

        <Stack direction="row" spacing={1} sx={{ alignItems: 'baseline', mb: 1 }}>
          <Typography variant="h6" component="span" sx={{ fontFamily: '"Anton", sans-serif' }}>
            {formatPrice(product.price)}
          </Typography>
          {product.oldPrice && (
            <Typography
              variant="body2"
              component="span"
              color="text.secondary"
              sx={{ textDecoration: 'line-through' }}
            >
              {formatPrice(product.oldPrice)}
            </Typography>
          )}
        </Stack>

        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
          {product.stock <= 2 && product.stock > 0 ? (
            <Typography variant="caption" color="primary.light">
              Only {product.stock} left!
            </Typography>
          ) : outOfStock ? (
            <Typography variant="caption" color="text.secondary">
              Out of stock
            </Typography>
          ) : (
            <span />
          )}
          <Tooltip title={outOfStock ? 'Out of stock' : 'Add to cart'}>
            <span>
              <IconButton
                color="primary"
                size="small"
                disabled={outOfStock}
                onClick={handleAddToCart}
                aria-label={`Add ${product.name} to cart`}
              >
                <AddShoppingCartIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
        </Stack>
      </CardContent>
    </Card>
  );
}
