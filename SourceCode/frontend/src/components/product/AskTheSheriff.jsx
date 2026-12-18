import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Link,
  List,
  ListItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import LocalPoliceOutlinedIcon from '@mui/icons-material/LocalPoliceOutlined';
import { Link as RouterLink } from 'react-router-dom';
import { api, ApiError } from '../../api/client';
import { useAuth } from '../../context/AuthContext';

export default function AskTheSheriff({ productId }) {
  const { user } = useAuth();
  const [questions, setQuestions] = useState(undefined);
  const [questionText, setQuestionText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  function loadQuestions() {
    api
      .get(`/api/products/${productId}/questions`)
      .then(setQuestions)
      .catch(() => setQuestions([]));
  }

  useEffect(loadQuestions, [productId]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!questionText.trim()) return;

    setSubmitting(true);
    setError('');
    try {
      await api.post(`/api/products/${productId}/questions`, { questionText: questionText.trim() });
      setQuestionText('');
      loadQuestions();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not send your question.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Box sx={{ mt: 5 }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 2 }}>
        <LocalPoliceOutlinedIcon color="secondary" />
        <Typography variant="h5">Ask the Sheriff</Typography>
      </Stack>

      {questions === undefined ? null : questions.length === 0 ? (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          No questions yet. Be the first to ask.
        </Typography>
      ) : (
        <List sx={{ mb: 2 }}>
          {questions.map((question) => (
            <ListItem key={question.id} sx={{ display: 'block', px: 0 }}>
              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                {question.questionText}
              </Typography>
              {question.answerText ? (
                <Typography variant="body2" color="text.secondary" sx={{ pl: 2, mt: 0.5 }}>
                  <Box component="span" sx={{ color: 'secondary.main', fontWeight: 600 }}>
                    Sheriff:
                  </Box>{' '}
                  {question.answerText}
                </Typography>
              ) : (
                <Typography variant="body2" color="text.secondary" sx={{ pl: 2, mt: 0.5, fontStyle: 'italic' }}>
                  Waiting for the Sheriff…
                </Typography>
              )}
            </ListItem>
          ))}
        </List>
      )}

      {user ? (
        <Box component="form" onSubmit={handleSubmit}>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              value={questionText}
              onChange={(event) => setQuestionText(event.target.value)}
              placeholder="Does this guitar come with a case?"
              fullWidth
              size="small"
            />
            <Button
              type="submit"
              variant="contained"
              disabled={submitting}
              startIcon={submitting ? <CircularProgress size={16} color="inherit" /> : null}
            >
              Ask
            </Button>
          </Stack>
        </Box>
      ) : (
        <Typography variant="body2" color="text.secondary">
          <Link component={RouterLink} to="/login">
            Log in to ask
          </Link>
        </Typography>
      )}
    </Box>
  );
}
