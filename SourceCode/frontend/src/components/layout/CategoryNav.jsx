import { useEffect, useState } from 'react';
import { Box, Container, Stack } from '@mui/material';
import { Link as RouterLink, useLocation, useParams } from 'react-router-dom';
import { api } from '../../api/client';

export default function CategoryNav() {
  const [categories, setCategories] = useState([]);
  const location = useLocation();
  const { slug: activeSlug } = useParams();
  const isSecondHand = location.pathname === '/shop' && location.search.includes('condition=used');
  const onCategoryPage = location.pathname.startsWith('/category/');

  function linkSx(isActive) {
    const dimmed = onCategoryPage && !isActive;
    return {
      position: 'relative',
      color: isActive ? 'text.primary' : 'text.primary',
      opacity: dimmed ? 0.5 : 1,
      textDecoration: 'none',
      fontFamily: '"Anton", sans-serif',
      textTransform: 'uppercase',
      fontSize: 13,
      letterSpacing: '0.03em',
      whiteSpace: 'nowrap',
      paddingBottom: '6px',
      transition: 'opacity 0.2s ease, color 0.2s ease',
      '&::after': {
        content: '""',
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: '2px',
        borderRadius: '1px',
        backgroundColor: 'primary.main',
        transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
        transformOrigin: 'center',
        transition: 'transform 0.2s ease',
      },
      '&:hover': { opacity: 1, color: 'primary.light' },
      '&:focus-visible': {
        opacity: 1,
        outline: '2px solid',
        outlineColor: 'primary.light',
        outlineOffset: '3px',
      },
    };
  }

  useEffect(() => {
    api
      .get('/api/categories')
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  return (
    <Box
      sx={{
        bgcolor: '#000000',
        borderTop: 2,
        borderColor: 'primary.main',
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction="row"
          spacing={3}
          sx={{
            overflowX: 'auto',
            py: 1.25,
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {categories.map((category) => (
            <Box
              key={category.slug}
              component={RouterLink}
              to={`/category/${category.slug}`}
              aria-current={category.slug === activeSlug ? 'page' : undefined}
              sx={linkSx(category.slug === activeSlug)}
            >
              {category.name}
            </Box>
          ))}
          <Box
            component={RouterLink}
            to="/shop?condition=used"
            aria-current={isSecondHand ? 'page' : undefined}
            sx={linkSx(isSecondHand)}
          >
            Second-hand
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
