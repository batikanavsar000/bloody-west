import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Grid,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { api, ApiError } from '../../api/client';

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' };

export default function Footer() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  function handleChange(field) {
    return (event) => setForm((current) => ({ ...current, [field]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setErrors({});
    setError('');

    try {
      await api.post('/api/contact', form);
      setSent(true);
      setForm(EMPTY_FORM);
    } catch (err) {
      if (err instanceof ApiError && err.fieldErrors) {
        setErrors(err.fieldErrors);
      } else {
        setError('Could not send your message. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Box component="footer" sx={{ bgcolor: 'background.paper', borderTop: 1, borderColor: 'divider', mt: 'auto' }}>
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Grid container spacing={6}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Typography variant="h6" gutterBottom>
              Bloody West
            </Typography>
            <Typography variant="body2" color="text.secondary">
              An underground rock'n'roll store for instruments, amps, vinyl, tapes, CDs, apparel
              and collectibles. From the street to the stage.
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <Typography variant="h6" gutterBottom>
              Write to us
            </Typography>

            {sent && (
              <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSent(false)}>
                Message sent. We'll get back to you soon.
              </Alert>
            )}
            {error && (
              <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
                {error}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit} noValidate>
              <Stack spacing={2}>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <TextField
                    label="Name"
                    value={form.name}
                    onChange={handleChange('name')}
                    error={Boolean(errors.name)}
                    helperText={errors.name}
                    fullWidth
                    required
                  />
                  <TextField
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    error={Boolean(errors.email)}
                    helperText={errors.email}
                    fullWidth
                    required
                  />
                </Stack>
                <TextField
                  label="Subject"
                  value={form.subject}
                  onChange={handleChange('subject')}
                  error={Boolean(errors.subject)}
                  helperText={errors.subject}
                  fullWidth
                  required
                />
                <TextField
                  label="Message"
                  value={form.message}
                  onChange={handleChange('message')}
                  error={Boolean(errors.message)}
                  helperText={errors.message}
                  fullWidth
                  required
                  multiline
                  minRows={3}
                />
                <Box>
                  <Button
                    type="submit"
                    variant="contained"
                    disabled={submitting}
                    startIcon={submitting ? <CircularProgress size={16} color="inherit" /> : null}
                  >
                    Send message
                  </Button>
                </Box>
              </Stack>
            </Box>
          </Grid>
        </Grid>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 6 }}>
          © {new Date().getFullYear()} Bloody West. Web Design and Programming course project.
        </Typography>
      </Container>
    </Box>
  );
}
