import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { api, ApiError } from '../api/client';
import { formatPrice } from '../utils/format';

const FREE_SHIPPING_THRESHOLD = 500;
const SHIPPING_FEE = 79;

const EMPTY_FORM = { shippingName: '', shippingAddress: '', shippingCity: '', phone: '' };

// FREE_SHIPPING_THRESHOLD/SHIPPING_FEE/subtotal here are only for showing the customer a
// live total as they fill the form. The actual order submission below sends just product
// ids and quantities - the real price, stock check and total are decided server-side
// (see OrderService), so nothing calculated on this page is ever trusted as the charge.
export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [placeError, setPlaceError] = useState('');
  const [placedOrder, setPlacedOrder] = useState(null);

  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shippingFee;

  function handleChange(field) {
    return (event) => setForm((current) => ({ ...current, [field]: event.target.value }));
  }

  function validate() {
    const nextErrors = {};
    if (!form.shippingName.trim()) nextErrors.shippingName = 'Name is required';
    if (!form.shippingAddress.trim()) nextErrors.shippingAddress = 'Address is required';
    if (!form.shippingCity.trim()) nextErrors.shippingCity = 'City is required';
    if (!form.phone.trim()) {
      nextErrors.phone = 'Phone is required';
    } else if (!/^[\d\s+()-]{7,}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Enter a valid phone number';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleReviewOrder(event) {
    event.preventDefault();
    if (validate()) {
      setConfirmOpen(true);
    }
  }

  async function handleConfirmPlaceOrder() {
    setPlacing(true);
    setPlaceError('');
    try {
      const order = await api.post('/api/orders', {
        items: items.map((item) => ({ productId: item.productId, quantity: item.quantity })),
        ...form,
      });
      setConfirmOpen(false);
      setPlacedOrder(order);
      clearCart();
    } catch (err) {
      setConfirmOpen(false);
      if (err instanceof ApiError && err.status === 409) {
        setPlaceError(err.message);
      } else if (err instanceof ApiError && err.fieldErrors) {
        setErrors(err.fieldErrors);
        setPlaceError('Please fix the highlighted fields and try again.');
      } else {
        setPlaceError('Something went wrong placing your order. Please try again.');
      }
    } finally {
      setPlacing(false);
    }
  }

  if (placedOrder) {
    return (
      <Container maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom>
          Order placed!
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Your ticket #{placedOrder.id} is in{' '}
          <Box component={RouterLink} to="/orders" sx={{ color: 'primary.light' }}>
            My Orders
          </Box>
          .
        </Typography>
        <Stack direction="row" spacing={2} sx={{ justifyContent: 'center' }}>
          <Button component={RouterLink} to="/orders" variant="contained">
            View my orders
          </Button>
          <Button component={RouterLink} to="/shop" variant="outlined">
            Keep shopping
          </Button>
        </Stack>
      </Container>
    );
  }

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

  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, md: 5 } }}>
      <Typography variant="h4" gutterBottom>
        Checkout
      </Typography>

      {placeError && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setPlaceError('')}>
          {placeError}
        </Alert>
      )}

      <Stack direction={{ xs: 'column', md: 'row' }} spacing={4}>
        <Box
          component="form"
          onSubmit={handleReviewOrder}
          noValidate
          sx={{ flex: 1.3 }}
        >
          <Typography variant="h6" gutterBottom>
            Shipping details
          </Typography>
          <Stack spacing={2}>
            <TextField
              label="Full name"
              value={form.shippingName}
              onChange={handleChange('shippingName')}
              error={Boolean(errors.shippingName)}
              helperText={errors.shippingName}
              required
              fullWidth
            />
            <TextField
              label="Address"
              value={form.shippingAddress}
              onChange={handleChange('shippingAddress')}
              error={Boolean(errors.shippingAddress)}
              helperText={errors.shippingAddress}
              required
              fullWidth
              multiline
              minRows={2}
            />
            <TextField
              label="City"
              value={form.shippingCity}
              onChange={handleChange('shippingCity')}
              error={Boolean(errors.shippingCity)}
              helperText={errors.shippingCity}
              required
              fullWidth
            />
            <TextField
              label="Phone"
              value={form.phone}
              onChange={handleChange('phone')}
              error={Boolean(errors.phone)}
              helperText={errors.phone}
              required
              fullWidth
            />
            <Typography variant="caption" color="text.secondary">
              Payment is simulated for this demo.
            </Typography>
            <Button type="submit" variant="contained" size="large">
              Review order
            </Button>
          </Stack>
        </Box>

        <Box sx={{ flex: 1, bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: 2, p: 2.5, alignSelf: 'flex-start' }}>
          <Typography variant="h6" gutterBottom>
            Order summary
          </Typography>
          <Stack spacing={1} sx={{ mb: 2 }}>
            {items.map((item) => (
              <Stack key={item.productId} direction="row" sx={{ justifyContent: 'space-between' }}>
                <Typography variant="body2" noWrap sx={{ mr: 1 }}>
                  {item.quantity} × {item.name}
                </Typography>
                <Typography variant="body2">{formatPrice(item.price * item.quantity)}</Typography>
              </Stack>
            ))}
          </Stack>
          <Divider sx={{ mb: 1.5 }} />
          <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
            <Typography color="text.secondary">Subtotal</Typography>
            <Typography>{formatPrice(subtotal)}</Typography>
          </Stack>
          <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
            <Typography color="text.secondary">Shipping</Typography>
            <Typography>{shippingFee === 0 ? 'Free' : formatPrice(shippingFee)}</Typography>
          </Stack>
          <Divider sx={{ my: 1.5 }} />
          <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
            <Typography variant="h6">Total</Typography>
            <Typography variant="h6" sx={{ fontFamily: '"Anton", sans-serif' }}>
              {formatPrice(total)}
            </Typography>
          </Stack>
        </Box>
      </Stack>

      <Dialog open={confirmOpen} onClose={() => !placing && setConfirmOpen(false)}>
        <DialogTitle>Confirm your order</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Ship to {form.shippingName}, {form.shippingAddress}, {form.shippingCity}. Total:{' '}
            {formatPrice(total)}. Payment is simulated for this demo — no card is charged.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)} disabled={placing}>
            Cancel
          </Button>
          <Button onClick={handleConfirmPlaceOrder} variant="contained" disabled={placing}>
            Place order
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
