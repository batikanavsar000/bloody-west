import { useEffect, useState } from 'react';
import { Button, Container, Skeleton, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { api } from '../api/client';
import OrderTicket from '../components/orders/OrderTicket';

export default function Orders() {
  const [orders, setOrders] = useState(undefined);

  useEffect(() => {
    api
      .get('/api/orders/me')
      .then(setOrders)
      .catch(() => setOrders([]));
  }, []);

  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, md: 5 } }}>
      <Typography variant="h4" gutterBottom>
        My Orders
      </Typography>

      {orders === undefined ? (
        <Stack spacing={2}>
          <Skeleton variant="rounded" height={120} />
          <Skeleton variant="rounded" height={120} />
        </Stack>
      ) : orders.length === 0 ? (
        <Stack spacing={2} sx={{ alignItems: 'flex-start', py: 6 }}>
          <Typography variant="body1" color="text.secondary">
            No orders yet.
          </Typography>
          <Button component={RouterLink} to="/shop" variant="contained">
            Browse the store
          </Button>
        </Stack>
      ) : (
        <Stack spacing={2.5}>
          {orders.map((order) => (
            <OrderTicket key={order.id} order={order} />
          ))}
        </Stack>
      )}
    </Container>
  );
}
