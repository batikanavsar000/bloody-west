import { useEffect, useState } from 'react';
import { Box, Skeleton, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { api } from '../../api/client';
import { formatPrice } from '../../utils/format';

export default function WantedBanner() {
  const [product, setProduct] = useState(undefined);

  useEffect(() => {
    api
      .get('/api/products/featured')
      .then(setProduct)
      .catch(() => setProduct(null));
  }, []);

  if (product === null) {
    return null;
  }

  return (
    <Box
      sx={{
        bgcolor: 'text.primary',
        color: '#2B2523',
        border: '3px double',
        borderColor: 'primary.main',
        borderRadius: 2,
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        p: { xs: 2, md: 2.5 },
        height: '100%',
      }}
    >
      {product === undefined ? (
        <>
          <Skeleton variant="circular" width={90} height={90} />
          <Box sx={{ flex: 1 }}>
            <Skeleton width="40%" />
            <Skeleton width="80%" />
            <Skeleton width="60%" />
          </Box>
        </>
      ) : (
        <>
          <Box
            component="img"
            src={product.imageUrl}
            alt=""
            sx={{
              width: { xs: '32%', sm: '40%' },
              aspectRatio: '1 / 1',
              objectFit: 'cover',
              borderRadius: '50%',
              boxShadow: '0 6px 16px rgba(0,0,0,.35)',
            }}
          />
          <Box sx={{ minWidth: 0 }}>
            <Typography
              sx={{
                fontFamily: '"Anton", sans-serif',
                color: 'primary.main',
                letterSpacing: '0.12em',
                fontSize: { xs: '1.4rem', md: '1.8rem' },
              }}
            >
              WANTED
            </Typography>
            <Typography variant="body2" noWrap>
              {product.name}
            </Typography>
            <Typography sx={{ fontFamily: '"Anton", sans-serif', fontSize: '1.4rem', mt: 1 }}>
              {formatPrice(product.price)}
              {product.oldPrice && (
                <Box
                  component="s"
                  sx={{ fontSize: '0.85rem', ml: 1, color: '#8a7f73', fontFamily: '"DM Sans", sans-serif' }}
                >
                  {formatPrice(product.oldPrice)}
                </Box>
              )}
            </Typography>
            <Typography
              component={RouterLink}
              to={`/product/${product.id}`}
              variant="body2"
              sx={{
                display: 'inline-block',
                mt: 1,
                color: 'primary.main',
                borderBottom: '1px solid',
                textDecoration: 'none',
              }}
            >
              Claim the reward →
            </Typography>
          </Box>
        </>
      )}
    </Box>
  );
}
