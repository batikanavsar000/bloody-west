import { useEffect, useState } from 'react';
import {
  Box,
  CircularProgress,
  IconButton,
  InputAdornment,
  Snackbar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import SearchIcon from '@mui/icons-material/Search';
import ProductImage from '../common/ProductImage';
import { api } from '../../api/client';

// Backstage tab for editing stock counts. Each row saves independently (a single
// PATCH /api/admin/products/{id}/stock) so one slow or failed save doesn't block the rest.
export default function StockTab() {
  const [products, setProducts] = useState(undefined);
  const [drafts, setDrafts] = useState({});
  const [saving, setSaving] = useState({});
  const [search, setSearch] = useState('');
  const [savedMessage, setSavedMessage] = useState('');

  function load() {
    api
      .get('/api/admin/products')
      .then((data) => {
        setProducts(data);
        setDrafts(Object.fromEntries(data.map((p) => [p.id, p.stock])));
      })
      .catch(() => setProducts([]));
  }

  useEffect(load, []);

  async function handleSave(product) {
    const nextStock = Number(drafts[product.id]);
    if (Number.isNaN(nextStock) || nextStock < 0) return;

    setSaving((current) => ({ ...current, [product.id]: true }));
    try {
      const updated = await api.patch(`/api/admin/products/${product.id}/stock`, { stock: nextStock });
      setProducts((current) => current.map((p) => (p.id === updated.id ? updated : p)));
      setSavedMessage(`Stock for "${updated.name}" saved.`);
    } catch {
      setSavedMessage('Could not save stock. Please try again.');
    } finally {
      setSaving((current) => ({ ...current, [product.id]: false }));
    }
  }

  const filtered = (products ?? []).filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <Box>
      <TextField
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search products"
        size="small"
        sx={{ mb: 2, maxWidth: 320 }}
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

      {products === undefined && (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 4 }}>
          <CircularProgress size={20} />
          <Typography color="text.secondary">Loading products…</Typography>
        </Box>
      )}

      {products !== undefined && products.length === 0 && (
        <Typography color="text.secondary" sx={{ py: 4 }}>
          No products yet. Add one from the Add Product tab.
        </Typography>
      )}

      {products !== undefined && products.length > 0 && (
      <TableContainer sx={{ border: 1, borderColor: 'divider', borderRadius: 2 }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Image</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Category</TableCell>
              <TableCell align="right">Stock</TableCell>
              <TableCell align="center">Save</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filtered.map((product) => {
              const lowStock = Number(drafts[product.id]) <= 2;
              return (
                <TableRow
                  key={product.id}
                  sx={lowStock ? { bgcolor: 'rgba(155, 32, 30, 0.15)' } : undefined}
                >
                  <TableCell sx={{ width: 56 }}>
                    <Box sx={{ width: 40, borderRadius: 1, overflow: 'hidden' }}>
                      <ProductImage src={product.imageUrl} alt={product.name} />
                    </Box>
                  </TableCell>
                  <TableCell>{product.name}</TableCell>
                  <TableCell>{product.category.name}</TableCell>
                  <TableCell align="right">
                    <TextField
                      type="number"
                      size="small"
                      value={drafts[product.id] ?? product.stock}
                      onChange={(event) =>
                        setDrafts((current) => ({ ...current, [product.id]: event.target.value }))
                      }
                      slotProps={{ htmlInput: { style: { textAlign: 'right', width: 64 }, min: 0 } }}
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Tooltip title="Save stock">
                      <span>
                        <IconButton
                          color="primary"
                          size="small"
                          aria-label={`Save stock for ${product.name}`}
                          onClick={() => handleSave(product)}
                          disabled={
                            saving[product.id] || Number(drafts[product.id]) === product.stock
                          }
                        >
                          {saving[product.id] ? (
                            <CircularProgress size={16} />
                          ) : (
                            <SaveIcon fontSize="small" />
                          )}
                        </IconButton>
                      </span>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
      )}

      <Snackbar
        open={Boolean(savedMessage)}
        autoHideDuration={2500}
        onClose={() => setSavedMessage('')}
        message={savedMessage}
      />
    </Box>
  );
}
