import { useEffect, useState } from 'react';
import { Badge, Container, Tab, Tabs, Typography } from '@mui/material';
import AddBoxOutlinedIcon from '@mui/icons-material/AddBoxOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import ForumOutlinedIcon from '@mui/icons-material/ForumOutlined';
import AddProductTab from '../components/backstage/AddProductTab';
import StockTab from '../components/backstage/StockTab';
import MessagesTab from '../components/backstage/MessagesTab';
import { api } from '../api/client';

// Admin dashboard page, reachable only via RequireAdmin (App.jsx). Just tab navigation and
// a shared "unanswered" badge count - each tab below owns its own data and API calls.
export default function Backstage() {
  const [tab, setTab] = useState(0);
  const [unansweredCount, setUnansweredCount] = useState(0);

  function loadUnansweredCount() {
    Promise.all([
      api.get('/api/admin/questions?status=unanswered'),
      api.get('/api/admin/messages?status=unreplied'),
    ])
      .then(([questions, messages]) => setUnansweredCount(questions.length + messages.length))
      .catch(() => {});
  }

  useEffect(loadUnansweredCount, []);

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      <Typography variant="h4" gutterBottom>
        Backstage
      </Typography>

      <Tabs
        value={tab}
        onChange={(event, value) => setTab(value)}
        variant="scrollable"
        scrollButtons="auto"
        allowScrollButtonsMobile
        sx={{ mb: 3, borderBottom: 1, borderColor: 'divider' }}
      >
        <Tab icon={<AddBoxOutlinedIcon />} iconPosition="start" label="Add Product" />
        <Tab icon={<Inventory2OutlinedIcon />} iconPosition="start" label="Stock" />
        <Tab
          icon={
            <Badge badgeContent={unansweredCount} color="primary">
              <ForumOutlinedIcon />
            </Badge>
          }
          iconPosition="start"
          label="Messages"
        />
      </Tabs>

      {tab === 0 && <AddProductTab />}
      {tab === 1 && <StockTab />}
      {tab === 2 && <MessagesTab onCountsChange={loadUnansweredCount} />}
    </Container>
  );
}
