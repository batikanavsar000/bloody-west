import { Box, Typography } from '@mui/material';

export default function FreeShippingBanner() {
  return (
    <Box
      sx={{
        bgcolor: 'background.paper',
        border: 1,
        borderColor: 'divider',
        borderRadius: 2,
        p: { xs: 2, md: 2.5 },
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <Box>
        <Typography
          variant="h5"
          sx={{ lineHeight: 1.05, fontSize: { xs: '1.4rem', md: '1.7rem' } }}
        >
          Free shipping
          <Box component="span" sx={{ display: 'block', color: 'primary.light' }}>
            over ₺500
          </Box>
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Anywhere in Türkiye, straight from the underground.
        </Typography>
      </Box>
      <Box
        component="img"
        src="/images/hero/evolution-of-rock.png"
        alt=""
        sx={{
          width: '100%',
          maxHeight: { xs: 70, md: 90 },
          objectFit: 'contain',
          objectPosition: 'right bottom',
          opacity: 0.85,
          mt: 1,
        }}
      />
    </Box>
  );
}
