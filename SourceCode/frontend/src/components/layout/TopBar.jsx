import { Box, Container, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export default function TopBar() {
  return (
    <Box sx={{ bgcolor: 'background.default', borderBottom: 1, borderColor: 'divider' }}>
      <Container maxWidth="lg">
        <Stack
          direction="row"
          sx={{ justifyContent: 'space-between', alignItems: 'center', py: 0.75, fontSize: 13 }}
        >
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ display: { xs: 'none', sm: 'block' } }}
          >
            Free shipping over ₺500
          </Typography>
          <Stack direction="row" spacing={2}>
            <Typography
              component={RouterLink}
              to="/orders"
              variant="body2"
              sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.light' } }}
            >
              My orders
            </Typography>
            <Typography
              component={RouterLink}
              to="/shop"
              variant="body2"
              sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.light' } }}
            >
              Ask the Sheriff
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ display: { xs: 'none', sm: 'block' } }}
            >
              Easy returns
            </Typography>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
