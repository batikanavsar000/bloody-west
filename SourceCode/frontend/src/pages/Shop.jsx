import { useEffect, useState } from 'react';
import {
  Chip,
  Container,
  FormControl,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { useSearchParams } from 'react-router-dom';
import ProductGrid from '../components/shop/ProductGrid';
import { useProducts } from '../hooks/useProducts';
import { api } from '../api/client';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: low to high' },
  { value: 'price_desc', label: 'Price: high to low' },
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState([]);
  const [searchInput, setSearchInput] = useState(searchParams.get('q') ?? '');

  const category = searchParams.get('category') ?? '';
  const condition = searchParams.get('condition') ?? '';
  const sort = searchParams.get('sort') ?? 'newest';
  const q = searchParams.get('q') ?? '';

  const products = useProducts({ category, condition, q, sort });

  useEffect(() => {
    api
      .get('/api/categories')
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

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

  const activeCategory = categories.find((c) => c.slug === category);

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      <Typography variant="h4" gutterBottom>
        {activeCategory ? activeCategory.name : condition === 'used' ? 'Second-hand' : 'Shop'}
      </Typography>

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
          placeholder="Search products"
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

        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel id="category-label">Category</InputLabel>
          <Select
            labelId="category-label"
            label="Category"
            value={category}
            onChange={(event) => updateParam('category', event.target.value)}
          >
            <MenuItem value="">All categories</MenuItem>
            {categories.map((c) => (
              <MenuItem key={c.slug} value={c.slug}>
                {c.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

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

      {q && (
        <Chip
          label={`Search: "${q}"`}
          onDelete={() => {
            setSearchInput('');
            updateParam('q', '');
          }}
          sx={{ mb: 2 }}
        />
      )}

      <ProductGrid products={products} />
    </Container>
  );
}
