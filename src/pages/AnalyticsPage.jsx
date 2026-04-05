import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Box, Typography, Grid, Card, CardContent, ToggleButtonGroup, ToggleButton,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
} from '@mui/material';
import {
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { fetchAnalytics, setPeriod } from '../store/slices/analyticsSlice';
import { formatCurrency, formatNumber } from '../utils/mockData';
import { CardSkeleton, ChartSkeleton } from '../components/common/LoadingSkeleton';
import ErrorAlert from '../components/common/ErrorAlert';
import StatCard from '../components/common/StatCard';
import PeopleIcon from '@mui/icons-material/People';
import PersonIcon from '@mui/icons-material/Person';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

export default function AnalyticsPage() {
  const dispatch = useDispatch();
  const { overview, revenueChart, userActivityChart, trafficSources, topProducts, period, loading, error } = useSelector((state) => state.analytics);

  useEffect(() => {
    dispatch(fetchAnalytics(period));
  }, [dispatch, period]);

  const handlePeriodChange = (_, newPeriod) => {
    if (newPeriod) {
      dispatch(setPeriod(newPeriod));
    }
  };

  if (error) return <ErrorAlert error={error} onRetry={() => dispatch(fetchAnalytics(period))} />;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h4">Analytics</Typography>
        <ToggleButtonGroup value={period} exclusive onChange={handlePeriodChange} size="small">
          <ToggleButton value="7d">7 Days</ToggleButton>
          <ToggleButton value="30d">30 Days</ToggleButton>
          <ToggleButton value="90d">90 Days</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {/* Stats */}
      {loading ? (
        <CardSkeleton count={4} />
      ) : (
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StatCard title="Total Users" value={formatNumber(overview.totalUsers)} change={8.2} changeLabel="vs last period" icon={PeopleIcon} color="primary" />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StatCard title="Active Users" value={formatNumber(overview.activeUsers)} change={12.5} changeLabel="vs last period" icon={PersonIcon} color="success" />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StatCard title="Revenue" value={formatCurrency(overview.revenue)} change={overview.growth} changeLabel="vs last period" icon={AttachMoneyIcon} color="warning" />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StatCard title="Growth Rate" value={`${overview.growth}%`} change={3.1} changeLabel="vs last period" icon={TrendingUpIcon} color="secondary" />
          </Grid>
        </Grid>
      )}

      {/* Revenue Line Chart */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, lg: 8 }}>
          {loading ? (
            <ChartSkeleton height={350} />
          ) : (
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>Revenue & Expenses</Typography>
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={revenueChart}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip formatter={(val) => formatCurrency(val)} />
                    <Legend />
                    <Line type="monotone" dataKey="revenue" stroke="#1976d2" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="expenses" stroke="#d32f2f" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="profit" stroke="#2e7d32" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          )}
        </Grid>
        <Grid size={{ xs: 12, lg: 4 }}>
          {loading ? (
            <ChartSkeleton height={350} />
          ) : (
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>Traffic Sources</Typography>
                <ResponsiveContainer width="100%" height={350}>
                  <PieChart>
                    <Pie
                      data={trafficSources}
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={110}
                      paddingAngle={4}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {trafficSources.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(val) => formatNumber(val)} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          )}
        </Grid>
      </Grid>

      {/* User Activity & Top Products */}
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, lg: 7 }}>
          {loading ? (
            <ChartSkeleton height={300} />
          ) : (
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>User Activity Trends</Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={userActivityChart}>
                    <defs>
                      <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1976d2" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#1976d2" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#9c27b0" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#9c27b0" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="activeUsers" stroke="#1976d2" fillOpacity={1} fill="url(#colorActive)" name="Active Users" />
                    <Area type="monotone" dataKey="sessions" stroke="#9c27b0" fillOpacity={1} fill="url(#colorSessions)" name="Sessions" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          )}
        </Grid>
        <Grid size={{ xs: 12, lg: 5 }}>
          {loading ? (
            <ChartSkeleton height={300} />
          ) : (
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>Top Products</Typography>
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Product</TableCell>
                        <TableCell align="right">Sales</TableCell>
                        <TableCell align="right">Revenue</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {topProducts.map((product) => (
                        <TableRow key={product.name} hover>
                          <TableCell>{product.name}</TableCell>
                          <TableCell align="right">{formatNumber(product.sales)}</TableCell>
                          <TableCell align="right">{formatCurrency(product.revenue)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          )}
        </Grid>
      </Grid>
    </Box>
  );
}
