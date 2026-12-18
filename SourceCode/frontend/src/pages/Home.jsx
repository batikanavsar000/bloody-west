import { Box, Container, Grid, Typography } from '@mui/material';
import HeroSlider from '../components/home/HeroSlider';
import WantedBanner from '../components/home/WantedBanner';
import FreeShippingBanner from '../components/home/FreeShippingBanner';
import TrustStrip from '../components/home/TrustStrip';
import ProductRow from '../components/home/ProductRow';

export default function Home() {
  return (
    <Box>
      <Container maxWidth="lg" sx={{ py: { xs: 2, md: 2.5 } }}>
        <Grid container spacing={2} sx={{ minHeight: { md: 460 } }}>
          <Grid size={{ xs: 12, md: 8.4 }}>
            <HeroSlider />
          </Grid>
          <Grid size={{ xs: 12, md: 3.6 }}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                height: '100%',
              }}
            >
              <Box sx={{ minHeight: 180, flex: 1 }}>
                <WantedBanner />
              </Box>
              <Box sx={{ minHeight: 180, flex: 1 }}>
                <FreeShippingBanner />
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>

      <TrustStrip />

      <ProductRow title="New arrivals" query="sort=newest" />

      <ProductRow title="Second-hand corner" query="condition=used" />

      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        <Typography variant="h5" gutterBottom>
          About Bloody West
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 720 }}>
          We're an underground rock'n'roll store for instruments, amps, vinyl, tapes, CDs, apparel
          and collectibles. New gear from our favorite brands, second-hand finds tested by our own
          crew, and a Sheriff who actually answers your questions. From the street to the stage.
        </Typography>
      </Container>
    </Box>
  );
}
