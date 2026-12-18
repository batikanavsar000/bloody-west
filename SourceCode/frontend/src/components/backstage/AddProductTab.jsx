import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  FormControl,
  FormControlLabel,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Switch,
  TextField,
  Typography,
} from '@mui/material';
import ProductCard from '../common/ProductCard';
import { api, ApiError } from '../../api/client';

const CONDITIONS = ['NEW', 'MINT', 'GOOD', 'WORN'];

const EMPTY_FORM = {
  name: '',
  categorySlug: '',
  price: '',
  oldPrice: '',
  stock: '',
  condition: 'NEW',
  imageUrl: '',
  cutoutUrl: '',
  description: '',
  featured: false,
  subtype: '',
};

// Backstage tab for creating a new product. This form's own validation is just UX - the
// backend re-validates everything (see CreateProductRequest) before it ever touches the DB.
export default function AddProductTab() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/api/categories')
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  function handleChange(field) {
    return (event) =>
      setForm((current) => ({
        ...current,
        [field]: field === 'featured' ? event.target.checked : event.target.value,
      }));
  }

  function validate() {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Name is required';
    if (!form.categorySlug) nextErrors.categorySlug = 'Category is required';
    if (!form.price || Number(form.price) <= 0) nextErrors.price = 'Price must be positive';
    if (form.stock === '' || Number(form.stock) < 0) nextErrors.stock = 'Stock cannot be negative';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSuccess('');
    setError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      const created = await api.post('/api/admin/products', {
        name: form.name.trim(),
        categorySlug: form.categorySlug,
        price: Number(form.price),
        oldPrice: form.oldPrice ? Number(form.oldPrice) : null,
        stock: Number(form.stock),
        condition: form.condition,
        imageUrl: form.imageUrl.trim() || null,
        cutoutUrl: form.cutoutUrl.trim() || null,
        description: form.description.trim() || null,
        featured: form.featured,
        subtype: form.subtype.trim() || null,
      });
      setSuccess(`"${created.name}" was added to the catalog.`);
      setForm(EMPTY_FORM);
      setErrors({});
    } catch (err) {
      if (err instanceof ApiError && err.fieldErrors) {
        setErrors(err.fieldErrors);
      } else {
        setError('Could not add the product. Please check the form and try again.');
      }
    } finally {
      setSubmitting(false);
    }
  }

  const previewProduct = {
    id: 'preview',
    name: form.name || 'Product name',
    price: Number(form.price) || 0,
    oldPrice: form.oldPrice ? Number(form.oldPrice) : null,
    stock: form.stock === '' ? 0 : Number(form.stock),
    condition: form.condition,
    secondHand: form.condition !== 'NEW',
    imageUrl: form.imageUrl.trim(),
  };

  return (
    <Grid container spacing={4}>
      <Grid size={{ xs: 12, md: 7 }}>
        {success && (
          <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess('')}>
            {success}
          </Alert>
        )}
        {error && (
          <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Stack spacing={2}>
            <TextField
              label="Name"
              value={form.name}
              onChange={handleChange('name')}
              error={Boolean(errors.name)}
              helperText={errors.name}
              required
              fullWidth
            />

            <FormControl fullWidth required error={Boolean(errors.categorySlug)}>
              <InputLabel id="category-select-label">Category</InputLabel>
              <Select
                labelId="category-select-label"
                label="Category"
                value={form.categorySlug}
                onChange={handleChange('categorySlug')}
              >
                {categories.map((category) => (
                  <MenuItem key={category.slug} value={category.slug}>
                    {category.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <Stack direction="row" spacing={2}>
              <TextField
                label="Price"
                type="number"
                value={form.price}
                onChange={handleChange('price')}
                error={Boolean(errors.price)}
                helperText={errors.price}
                required
                fullWidth
              />
              <TextField
                label="Old price (optional)"
                type="number"
                value={form.oldPrice}
                onChange={handleChange('oldPrice')}
                fullWidth
              />
            </Stack>

            <Stack direction="row" spacing={2}>
              <TextField
                label="Stock"
                type="number"
                value={form.stock}
                onChange={handleChange('stock')}
                error={Boolean(errors.stock)}
                helperText={errors.stock}
                required
                fullWidth
              />
              <FormControl fullWidth>
                <InputLabel id="condition-select-label">Condition</InputLabel>
                <Select
                  labelId="condition-select-label"
                  label="Condition"
                  value={form.condition}
                  onChange={handleChange('condition')}
                >
                  {CONDITIONS.map((condition) => (
                    <MenuItem key={condition} value={condition}>
                      {condition}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Stack>

            <TextField
              label="Image URL"
              value={form.imageUrl}
              onChange={handleChange('imageUrl')}
              helperText="/images/products/<file>.jpg or an https link"
              fullWidth
            />

            <TextField
              label="Showcase image (transparent PNG/WebP, optional)"
              value={form.cutoutUrl}
              onChange={handleChange('cutoutUrl')}
              helperText="/images/products/cutouts/<file>.webp — used by the category page's Showcase view; falls back to a framed photo if left blank"
              fullWidth
            />

            <TextField
              label="Subtype (optional)"
              value={form.subtype}
              onChange={handleChange('subtype')}
              helperText="e.g. Electric, Acoustic, Bass — used for the category page's quick filters"
              fullWidth
            />

            <TextField
              label="Description"
              value={form.description}
              onChange={handleChange('description')}
              fullWidth
              multiline
              minRows={3}
            />

            <FormControlLabel
              control={<Switch checked={form.featured} onChange={handleChange('featured')} />}
              label="Featured (shown as the WANTED product)"
            />

            <Box>
              <Button type="submit" variant="contained" size="large" disabled={submitting}>
                Add product
              </Button>
            </Box>
          </Stack>
        </Box>
      </Grid>

      <Grid size={{ xs: 12, md: 5 }}>
        <Typography variant="overline" color="text.secondary">
          Live preview
        </Typography>
        <Box sx={{ maxWidth: 280, mt: 1 }}>
          <ProductCard product={previewProduct} />
        </Box>
      </Grid>
    </Grid>
  );
}
