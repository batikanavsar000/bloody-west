import { Box, Container, Grid, Stack, Typography } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import ReplayOutlinedIcon from '@mui/icons-material/ReplayOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import LocalPoliceOutlinedIcon from '@mui/icons-material/LocalPoliceOutlined';

const ITEMS = [
  { icon: LockOutlinedIcon, title: 'Secure checkout', sub: '256-bit SSL' },
  { icon: ReplayOutlinedIcon, title: '15-day returns', sub: 'No questions asked' },
  { icon: VerifiedOutlinedIcon, title: 'Tested second-hand', sub: 'Every item checked' },
  { icon: LocalPoliceOutlinedIcon, title: 'Ask the Sheriff', sub: 'Answers to product questions' },
];

export default function TrustStrip() {
  return (
    <Box sx={{ borderTop: 1, borderBottom: 1, borderColor: 'divider' }}>
      <Container maxWidth="lg">
        <Grid container>
          {ITEMS.map(({ icon: Icon, title, sub }) => (
            <Grid key={title} size={{ xs: 6, md: 3 }} sx={{ py: 2.5, textAlign: 'center' }}>
              <Stack spacing={0.5} sx={{ alignItems: 'center' }}>
                <Icon color="secondary" />
                <Typography sx={{ fontFamily: '"Anton", sans-serif', fontSize: '0.9rem', letterSpacing: '0.04em' }}>
                  {title}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {sub}
                </Typography>
              </Stack>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
