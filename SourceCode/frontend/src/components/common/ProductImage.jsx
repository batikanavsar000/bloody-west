import { useState } from 'react';
import { Box } from '@mui/material';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';

export default function ProductImage({ src, alt, sx }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: 'background.default',
          color: 'text.secondary',
          aspectRatio: '1 / 1',
          width: '100%',
          ...sx,
        }}
      >
        <Inventory2OutlinedIcon sx={{ fontSize: '2.5rem' }} />
      </Box>
    );
  }

  return (
    <Box
      component="img"
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      sx={{
        width: '100%',
        aspectRatio: '1 / 1',
        objectFit: 'cover',
        display: 'block',
        ...sx,
      }}
    />
  );
}
