import { Card, CardContent, Typography, Box } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';

export default function StatCard({ title, value, change, changeLabel, icon: Icon, color = 'primary' }) {
  const isPositive = change >= 0;

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {title}
            </Typography>
            <Typography variant="h4" fontWeight={700}>
              {value}
            </Typography>
          </Box>
          {Icon && (
            <Box sx={{ p: 1, borderRadius: 2, bgcolor: `${color}.light`, color: `${color}.dark`, display: 'flex' }}>
              <Icon />
            </Box>
          )}
        </Box>
        {change !== undefined && (
          <Box sx={{ display: 'flex', alignItems: 'center', mt: 1.5, gap: 0.5 }}>
            {isPositive ? (
              <TrendingUpIcon sx={{ fontSize: 18, color: 'success.main' }} />
            ) : (
              <TrendingDownIcon sx={{ fontSize: 18, color: 'error.main' }} />
            )}
            <Typography variant="body2" color={isPositive ? 'success.main' : 'error.main'} fontWeight={600}>
              {isPositive ? '+' : ''}{change}%
            </Typography>
            {changeLabel && (
              <Typography variant="body2" color="text.secondary" sx={{ ml: 0.5 }}>
                {changeLabel}
              </Typography>
            )}
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
