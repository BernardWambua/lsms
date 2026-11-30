import { Box, Button, Grid, Paper, Stack, Typography } from '@mui/material';
import AssignmentTurnedInOutlinedIcon from '@mui/icons-material/AssignmentTurnedInOutlined';
import InsightsOutlinedIcon from '@mui/icons-material/InsightsOutlined';
import EventNoteOutlinedIcon from '@mui/icons-material/EventNoteOutlined';
import { useNavigate } from 'react-router-dom';
import Logo from '../brand/Logo';

const STEPS = [
  { icon: AssignmentTurnedInOutlinedIcon, title: 'Assess', text: 'Self and supervisor ratings against the skills each job role requires.' },
  { icon: InsightsOutlinedIcon, title: 'Find the gaps', text: 'Gap scores by officer, role and department, ranked by priority.' },
  { icon: EventNoteOutlinedIcon, title: 'Plan and report', text: 'A costed annual training plan and a TNA report ready to submit.' },
];

// The public front door: what LSMS does, and the way in (accounts are by invitation).
export default function HomePage() {
  const navigate = useNavigate();
  return (
    <Box sx={{ py: { xs: 2, md: 6 } }}>
      <Grid container spacing={{ xs: 4, md: 8 }} alignItems="center">
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="overline" color="secondary.main">Welcome to LSMS</Typography>
          <Typography variant="h3" component="h1" sx={{ mt: 1, mb: 2, fontSize: { xs: '2rem', md: '2.75rem' } }}>
            Training needs assessment, from skills gap to training plan.
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.0625rem', mb: 4, maxWidth: 520 }}>
            LSMS helps public institutions assess staff competencies against each job role, see where the gaps are,
            and turn them into a costed annual training plan.
          </Typography>
          <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap" useFlexGap>
            <Button variant="contained" size="large" onClick={() => navigate('/login')}>Login</Button>
            <Typography variant="body2" color="text.secondary">
              Accounts are by invitation from your organisation's admin.
            </Typography>
          </Stack>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper elevation={3} sx={{ p: { xs: 3, md: 4 } }}>
            <Logo size={36} tagline />
            <Stack spacing={3} sx={{ mt: 4 }}>
              {STEPS.map(({ icon: Icon, title, text }, index) => (
                <Stack key={title} direction="row" spacing={2} alignItems="flex-start">
                  <Box sx={{ flexShrink: 0, width: 40, height: 40, borderRadius: 2, display: 'grid', placeItems: 'center',
                    bgcolor: index === STEPS.length - 1 ? 'rgba(13,148,136,0.1)' : 'rgba(29,78,216,0.08)',
                    color: index === STEPS.length - 1 ? 'secondary.main' : 'primary.main' }}
                  >
                    <Icon fontSize="small" />
                  </Box>
                  <Box>
                    <Typography fontWeight={600}>{title}</Typography>
                    <Typography variant="body2" color="text.secondary">{text}</Typography>
                  </Box>
                </Stack>
              ))}
            </Stack>
          </Paper>
        </Grid>
      </Grid>
      <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 10 }}>
        © {new Date().getFullYear()} LSMS. All rights reserved.
      </Typography>
    </Box>
  );
}
