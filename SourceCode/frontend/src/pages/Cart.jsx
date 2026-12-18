import {
  Box,
  Button,
  Container,
  Divider,
  IconButton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import ProductImage from '../components/common/ProductImage';
import { formatPrice } from '../utils/format';

const FREE_SHIPPING_THRESHOLD = 500;
const SHIPPING_FEE = 79;

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <Container maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h5" gutterBottom>
          Your cart is empty.
        </Typography>
        <Button component={RouterLink} to="/shop" variant="contained" sx={{ mt: 2 }}>
          Browse the store
        </Button>
      </Container>
    );
  }

  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shippingFee;

  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, md: 5 } }}>
      <Typography variant="h4" gutterBottom>
        Your cart
      </Typography>

      <Stack spacing={2} sx={{ mb: 4 }}>
        {items.map((item) => (
          <Stack
            key={item.productId}
            direction={{ xs: 'column', sm: 'row' }}
            spacing={{ xs: 1.5, sm: 2 }}
            sx={{
              alignItems: { xs: 'stretch', sm: 'center' },
              p: 1.5,
              bgcolor: 'background.paper',
              border: 1,
              borderColor: 'divider',
              borderRadius: 2,
            }}
          >
            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', minWidth: 0 }}>
              <Box sx={{ width: 72, borderRadius: 1, overflow: 'hidden', flexShrink: 0 }}>
                <ProductImage src={item.imageUrl} alt={item.name} />
              </Box>

              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography
                  component={RouterLink}
                  to={`/product/${item.productId}`}
                  variant="body1"
                  sx={{ fontWeight: 600, textDecoration: 'none' }}
                  noWrap
                >
                  {item.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {formatPrice(item.price)} each
                </Typography>
              </Box>
            </Stack>

            <Stack
              direction="row"
              spacing={1.5}
              sx={{ alignItems: 'center', justifyContent: { xs: 'space-between', sm: 'flex-end' } }}
            >
              <Stack direction="row" sx={{ border: 1, borderColor: 'divider', borderRadius: 1 }}>
                <IconButton
                  size="small"
                  onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                  aria-label={`Decrease quantity of ${item.name}`}
                >
                  <RemoveIcon fontSize="small" />
                </IconButton>
                <TextField
                  value={item.quantity}
                  size="small"
                  variant="standard"
                  slotProps={{
                    htmlInput: { style: { textAlign: 'center', width: 28 }, readOnly: true },
                    input: { disableUnderline: true },
                  }}
                />
                <IconButton
                  size="small"
                  onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                  aria-label={`Increase quantity of ${item.name}`}
                >
                  <AddIcon fontSize="small" />
                </IconButton>
              </Stack>

              <Typography sx={{ fontFamily: '"Anton", sans-serif', minWidth: 70, textAlign: 'right' }}>
                {formatPrice(item.price * item.quantity)}
              </Typography>

              <IconButton
                onClick={() => removeItem(item.productId)}
                aria-label={`Remove ${item.name} from cart`}
                color="default"
              >
                <DeleteOutlineIcon />
              </IconButton>
            </Stack>
          </Stack>
        ))}
      </Stack>

      <Box sx={{ maxWidth: 360, ml: 'auto' }}>
        <Stack spacing={1}>
          <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
            <Typography color="text.secondary">Subtotal</Typography>
            <Typography>{formatPrice(subtotal)}</Typography>
          </Stack>
          <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
            <Typography color="text.secondary">Shipping</Typography>
            <Typography>{shippingFee === 0 ? 'Free' : formatPrice(shippingFee)}</Typography>
          </Stack>
          {shippingFee > 0 && (
            <Typography variant="caption" color="text.secondary">
              Add {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for free shipping.
            </Typography>
          )}
          <Divider sx={{ my: 1 }} />
          <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
            <Typography variant="h6">Total</Typography>
            <Typography variant="h6" sx={{ fontFamily: '"Anton", sans-serif' }}>
              {formatPrice(total)}
            </Typography>
          </Stack>
          <Button
            variant="contained"
            size="large"
            sx={{ mt: 2 }}
            onClick={() => navigate('/checkout')}
          >
            Checkout
          </Button>
        </Stack>
      </Box>
    </Container>
  );
}
