import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Typography, Grid, Card, CardContent } from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import PersonIcon from '@mui/icons-material/Person';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { fetchAnalytics } from '../store/slices/analyticsSlice';
import { formatCurrency, formatNumber } from '../utils/mockData';
import StatCard from '../components/common/StatCard';
import { CardSkeleton, ChartSkeleton } from '../components/common/LoadingSkeleton';
import ErrorAlert from '../components/common/ErrorAlert';

export default function DashboardPage() {
  const dispatch = useDispatch();
  const { overview, revenueChart, userActivityChart, loading, error, period } = useSelector((state) => state.analytics);

  useEffect(() => {
    dispatch(fetchAnalytics(period));
  }, [dispatch, period]);

  if (error) return <ErrorAlert error={error} onRetry={() => dispatch(fetchAnalytics(period))} />;

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3 }}>Dashboard</Typography>

      {loading ? (
        <CardSkeleton count={4} />
      ) : (
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StatCard title="Total Users" value={formatNumber(overview.totalUsers)} change={8.2} changeLabel="vs last month" icon={PeopleIcon} color="primary" />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StatCard title="Active Users" value={formatNumber(overview.activeUsers)} change={12.5} changeLabel="vs last month" icon={PersonIcon} color="success" />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StatCard title="Revenue" value={formatCurrency(overview.revenue)} change={overview.growth} changeLabel="vs last month" icon={AttachMoneyIcon} color="warning" />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StatCard title="Growth" value={`${overview.growth}%`} change={3.1} changeLabel="vs last month" icon={TrendingUpIcon} color="secondary" />
          </Grid>
        </Grid>
      )}

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, lg: 7 }}>
          {loading ? (
            <ChartSkeleton height={350} />
          ) : (
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>Revenue Overview</Typography>
                <ResponsiveContainer width="100%" height={350}>
                  <AreaChart data={revenueChart}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1976d2" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#1976d2" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2e7d32" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#2e7d32" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip formatter={(val) => formatCurrency(val)} />
                    <Legend />
                    <Area type="monotone" dataKey="revenue" stroke="#1976d2" fillOpacity={1} fill="url(#colorRevenue)" />
                    <Area type="monotone" dataKey="profit" stroke="#2e7d32" fillOpacity={1} fill="url(#colorProfit)" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          )}
        </Grid>
        <Grid size={{ xs: 12, lg: 5 }}>
          {loading ? (
            <ChartSkeleton height={350} />
          ) : (
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>User Activity</Typography>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={userActivityChart.slice(-7)}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="activeUsers" fill="#1976d2" name="Active Users" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="newUsers" fill="#9c27b0" name="New Users" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          )}
        </Grid>
      </Grid>
    </Box>
  );
}
