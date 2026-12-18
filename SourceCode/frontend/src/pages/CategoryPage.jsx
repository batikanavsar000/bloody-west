import { useEffect, useState } from 'react';
import {
  Box,
  Breadcrumbs,
  Container,
  FormControl,
  InputAdornment,
  InputLabel,
  Link,
  MenuItem,
  Select,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { Link as RouterLink, useParams, useSearchParams } from 'react-router-dom';
import ProductGrid from '../components/shop/ProductGrid';
import CategoryQuickFilters from '../components/shop/CategoryQuickFilters';
import { CATEGORY_HEROES } from '../components/category-hero';
import ProductShowcase from '../components/showcase/ProductShowcase';
import AmbientBackground from '../components/ambient/AmbientBackground';
import { useProducts } from '../hooks/useProducts';
import { api } from '../api/client';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: low to high' },
  { value: 'price_desc', label: 'Price: high to low' },
];

export default function CategoryPage() {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState(undefined);
  const [searchInput, setSearchInput] = useState(searchParams.get('q') ?? '');
  const [view, setView] = useState('showcase');
  const [ambientProduct, setAmbientProduct] = useState(null);

  const condition = searchParams.get('condition') ?? '';
  const sort = searchParams.get('sort') ?? 'newest';
  const q = searchParams.get('q') ?? '';
  const subtype = searchParams.get('subtype') ?? '';

  const products = useProducts({ category: slug, condition, q, sort, subtype });

  useEffect(() => {
    setCategory(undefined);
    setAmbientProduct(null);
    api
      .get(`/api/categories/${slug}`)
      .then(setCategory)
      .catch(() => setCategory(null));
  }, [slug]);

  useEffect(() => {
    setSearchInput(q);
  }, [q]);

  function updateParam(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  }

  function handleSearchSubmit(event) {
    event.preventDefault();
    updateParam('q', searchInput.trim());
  }

  if (category === null) {
    return (
      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        <Typography variant="h4" gutterBottom>
          Category not found
        </Typography>
        <Link component={RouterLink} to="/shop">
          Back to shop
        </Link>
      </Container>
    );
  }

  const Hero = category ? CATEGORY_HEROES[category.slug] : null;

  return (
    <>
      <AmbientBackground categorySlug={slug} activeProduct={ambientProduct} />

      <Box sx={{ position: 'relative', zIndex: 1 }}>
      {Hero && <Hero category={category} />}

      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      {!Hero && (
        <>
      <Breadcrumbs sx={{ mb: 2 }}>
        <Link component={RouterLink} to="/" underline="hover" color="inherit">
          Home
        </Link>
        <Typography color="text.primary">{category?.name ?? ' '}</Typography>
      </Breadcrumbs>

      <Typography variant="h4" gutterBottom>
        {category?.name ?? ' '}
      </Typography>
        </>
      )}

      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
        <ToggleButtonGroup
          value={view}
          exclusive
          size="small"
          onChange={(event, next) => next && setView(next)}
          aria-label="Product view"
        >
          <ToggleButton value="showcase" aria-label="Showcase view">
            Showcase
          </ToggleButton>
          <ToggleButton value="grid" aria-label="Grid view">
            Grid
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>

      <CategoryQuickFilters
        slug={slug}
        subtype={subtype}
        condition={condition}
        onSubtypeChange={(value) => updateParam('subtype', value)}
        onToggleSecondHand={() => updateParam('condition', condition === 'used' ? '' : 'used')}
      />

      {view === 'grid' && (
        <Stack
          component="form"
          onSubmit={handleSearchSubmit}
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{ mb: 3 }}
        >
          <TextField
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search in this category"
            size="small"
            sx={{ flex: 1 }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              },
            }}
          />

          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel id="condition-label">Condition</InputLabel>
            <Select
              labelId="condition-label"
              label="Condition"
              value={condition}
              onChange={(event) => updateParam('condition', event.target.value)}
            >
              <MenuItem value="">New & used</MenuItem>
              <MenuItem value="new">New</MenuItem>
              <MenuItem value="used">Second-hand</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 190 }}>
            <InputLabel id="sort-label">Sort</InputLabel>
            <Select
              labelId="sort-label"
              label="Sort"
              value={sort}
              onChange={(event) => updateParam('sort', event.target.value)}
            >
              {SORT_OPTIONS.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
      )}

      {view === 'showcase' ? (
        <ProductShowcase
          products={products}
          categorySlug={slug}
          categoryName={category?.name ?? ''}
          onActiveProductChange={setAmbientProduct}
        />
      ) : (
        <ProductGrid products={products} onHoverProduct={setAmbientProduct} />
      )}
      </Container>
      </Box>
    </>
  );
}
