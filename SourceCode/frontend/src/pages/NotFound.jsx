import { Box, Button, Container, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export default function NotFound() {
  return (
    <Container maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
      <Box
        component="img"
        src="/images/hero/evolution-of-rock.png"
        alt=""
        sx={{ maxWidth: 240, mx: 'auto', display: 'block', mb: 4, opacity: 0.9 }}
      />
      <Typography variant="h4" gutterBottom>
        Lost in the desert.
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        There's nothing but tumbleweed at this address.
      </Typography>
      <Button component={RouterLink} to="/" variant="contained" size="large">
        Back to the store
      </Button>
    </Container>
  );
}
