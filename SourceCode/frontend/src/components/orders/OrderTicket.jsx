import { Box, Chip, Stack, Typography } from '@mui/material';
import { formatPrice } from '../../utils/format';

const STATUS_COLORS = {
  PLACED: 'warning',
  SHIPPED: 'info',
  DELIVERED: 'success',
};

function formatDateTime(isoString) {
  return new Date(isoString).toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function OrderTicket({ order }) {
  return (
    <Box
      sx={{
        display: 'flex',
        bgcolor: 'text.primary',
        color: '#2B2523',
        borderRadius: 2,
        overflow: 'hidden',
      }}
    >
      <Box sx={{ flex: 1, p: { xs: 2, sm: 3 }, minWidth: 0 }}>
        <Typography
          sx={{ fontFamily: '"Anton", sans-serif', letterSpacing: '0.08em', fontSize: '0.75rem', mb: 0.5 }}
        >
          ADMIT ONE · ORDER #{order.id}
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.7, mb: 1.5 }}>
          {formatDateTime(order.createdAt)}
        </Typography>

        <Stack spacing={0.5}>
          {order.items.map((item) => (
            <Stack key={item.productId} direction="row" sx={{ justifyContent: 'space-between' }}>
              <Typography variant="body2">
                {item.quantity} × {item.productName}
              </Typography>
              <Typography variant="body2">{formatPrice(item.lineTotal)}</Typography>
            </Stack>
          ))}
        </Stack>
      </Box>

      <Box
        sx={{
          position: 'relative',
          width: { xs: 110, sm: 150 },
          flexShrink: 0,
          borderLeft: '2px dashed #8a7f73',
          p: { xs: 1.5, sm: 2 },
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          gap: 1,
        }}
      >
        <Typography variant="caption" sx={{ opacity: 0.7 }}>
          Total
        </Typography>
        <Typography sx={{ fontFamily: '"Anton", sans-serif', fontSize: '1.3rem' }}>
          {formatPrice(order.total)}
        </Typography>
        <Chip
          label={order.status}
          size="small"
          color={STATUS_COLORS[order.status] ?? 'default'}
        />
      </Box>
    </Box>
  );
}
