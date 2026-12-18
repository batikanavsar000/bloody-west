import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  List,
  ListItem,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import { api } from '../../api/client';

function formatDateTime(isoString) {
  return new Date(isoString).toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

// Backstage tab combining two inboxes - product questions ("Ask the Sheriff") and contact
// form messages - since both are just "admin reads something and writes a reply" flows.
// onCountsChange lets the Backstage page refresh its tab badge after a reply is sent.
export default function MessagesTab({ onCountsChange }) {
  const [kind, setKind] = useState('questions');
  const [filter, setFilter] = useState('unanswered');
  const [questions, setQuestions] = useState([]);
  const [messages, setMessages] = useState([]);
  const [dialogItem, setDialogItem] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  function load() {
    setLoading(true);
    if (kind === 'questions') {
      api
        .get(`/api/admin/questions?status=${filter === 'unanswered' ? 'unanswered' : 'all'}`)
        .then(setQuestions)
        .catch(() => setQuestions([]))
        .finally(() => setLoading(false));
    } else {
      api
        .get(`/api/admin/messages?status=${filter === 'unanswered' ? 'unreplied' : 'all'}`)
        .then(setMessages)
        .catch(() => setMessages([]))
        .finally(() => setLoading(false));
    }
  }

  useEffect(load, [kind, filter]);

  function openDialog(item) {
    setDialogItem(item);
    setReplyText('');
  }

  async function handleSubmitReply() {
    if (!replyText.trim() || !dialogItem) return;
    setSubmitting(true);
    try {
      if (kind === 'questions') {
        await api.put(`/api/admin/questions/${dialogItem.id}/answer`, { answerText: replyText.trim() });
      } else {
        await api.put(`/api/admin/messages/${dialogItem.id}/reply`, { replyText: replyText.trim() });
      }
      setDialogItem(null);
      load();
      onCountsChange?.();
    } catch {
      // keep dialog open so the admin can retry
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Box>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 2, justifyContent: 'space-between' }}>
        <ToggleButtonGroup
          value={kind}
          exclusive
          onChange={(event, value) => value && setKind(value)}
          size="small"
        >
          <ToggleButton value="questions">Product questions</ToggleButton>
          <ToggleButton value="messages">Contact messages</ToggleButton>
        </ToggleButtonGroup>

        <ToggleButtonGroup
          value={filter}
          exclusive
          onChange={(event, value) => value && setFilter(value)}
          size="small"
        >
          <ToggleButton value="unanswered">
            {kind === 'questions' ? 'Unanswered' : 'Unreplied'}
          </ToggleButton>
          <ToggleButton value="all">All</ToggleButton>
        </ToggleButtonGroup>
      </Stack>

      {loading && (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 4 }}>
          <CircularProgress size={20} />
          <Typography color="text.secondary">Loading…</Typography>
        </Box>
      )}

      {!loading && kind === 'questions' ? (
        <List>
          {questions.length === 0 && (
            <Typography color="text.secondary" sx={{ py: 2 }}>
              Nothing here.
            </Typography>
          )}
          {questions.map((question) => (
            <ListItem
              key={question.id}
              sx={{
                display: 'block',
                border: 1,
                borderColor: 'divider',
                borderRadius: 2,
                mb: 1.5,
                p: 2,
              }}
            >
              <Stack direction="row" sx={{ justifyContent: 'space-between', mb: 0.5 }}>
                <Typography variant="caption" color="text.secondary">
                  {question.productName} — {question.askerName || 'A customer'} ·{' '}
                  {formatDateTime(question.createdAt)}
                </Typography>
                {!question.answerText && <Chip label="Unanswered" size="small" color="warning" />}
              </Stack>
              <Typography variant="body1" sx={{ fontWeight: 600, mb: 1 }}>
                {question.questionText}
              </Typography>
              {question.answerText ? (
                <Typography variant="body2" color="text.secondary">
                  <Box component="span" sx={{ color: 'secondary.main', fontWeight: 600 }}>
                    Sheriff:
                  </Box>{' '}
                  {question.answerText}
                </Typography>
              ) : (
                <Button size="small" variant="outlined" onClick={() => openDialog(question)}>
                  Answer
                </Button>
              )}
            </ListItem>
          ))}
        </List>
      ) : null}

      {!loading && kind === 'messages' ? (
        <List>
          {messages.length === 0 && (
            <Typography color="text.secondary" sx={{ py: 2 }}>
              Nothing here.
            </Typography>
          )}
          {messages.map((message) => (
            <ListItem
              key={message.id}
              sx={{
                display: 'block',
                border: 1,
                borderColor: 'divider',
                borderRadius: 2,
                mb: 1.5,
                p: 2,
              }}
            >
              <Stack direction="row" sx={{ justifyContent: 'space-between', mb: 0.5 }}>
                <Typography variant="caption" color="text.secondary">
                  {message.name} ({message.email}) · {formatDateTime(message.createdAt)}
                </Typography>
                {!message.replyText && <Chip label="Unreplied" size="small" color="warning" />}
              </Stack>
              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                {message.subject}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {message.message}
              </Typography>
              {message.replyText ? (
                <Typography variant="body2" color="text.secondary">
                  <Box component="span" sx={{ color: 'secondary.main', fontWeight: 600 }}>
                    Reply:
                  </Box>{' '}
                  {message.replyText}
                </Typography>
              ) : (
                <Button size="small" variant="outlined" onClick={() => openDialog(message)}>
                  Reply
                </Button>
              )}
            </ListItem>
          ))}
        </List>
      ) : null}

      <Dialog open={Boolean(dialogItem)} onClose={() => setDialogItem(null)} fullWidth maxWidth="sm">
        <DialogTitle>{kind === 'questions' ? 'Answer question' : 'Reply to message'}</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {kind === 'questions' ? dialogItem?.questionText : dialogItem?.message}
          </Typography>
          <TextField
            autoFocus
            label={kind === 'questions' ? 'Your answer' : 'Your reply'}
            value={replyText}
            onChange={(event) => setReplyText(event.target.value)}
            fullWidth
            multiline
            minRows={3}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogItem(null)} disabled={submitting}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmitReply}
            variant="contained"
            disabled={submitting || !replyText.trim()}
            startIcon={submitting ? <CircularProgress size={16} color="inherit" /> : null}
          >
            Send
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
