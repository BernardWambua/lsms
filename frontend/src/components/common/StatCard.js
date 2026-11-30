import PropTypes from 'prop-types';
import { Card, CardActionArea, CardContent, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function StatCard({ label, value, to, suffix }) {
  const navigate = useNavigate();
  const content = (
    <CardContent>
      <Typography variant="h4" fontWeight={700} color="primary.dark">{value === null || value === undefined ? '—' : `${value}${suffix || ''}`}</Typography>
      <Typography variant="body2" color="text.secondary" fontWeight={500}>{label}</Typography>
    </CardContent>
  );
  return (
    <Card variant="outlined" sx={{ height: '100%' }}>
      {to ? <CardActionArea onClick={() => navigate(to)} sx={{ height: '100%' }}>{content}</CardActionArea> : content}
    </Card>
  );
}

StatCard.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  to: PropTypes.string,
  suffix: PropTypes.string,
};
