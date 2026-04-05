import { Skeleton, Card, CardContent, Box, Stack } from '@mui/material';

export function TableSkeleton({ rows = 5, columns = 5 }) {
  return (
    <Box>
      <Skeleton variant="rectangular" height={56} sx={{ mb: 1, borderRadius: 1 }} />
      {Array.from({ length: rows }).map((_, i) => (
        <Stack key={i} direction="row" spacing={2} sx={{ mb: 1 }}>
          {Array.from({ length: columns }).map((_, j) => (
            <Skeleton key={j} variant="text" sx={{ flex: 1 }} height={48} />
          ))}
        </Stack>
      ))}
    </Box>
  );
}

export function CardSkeleton({ count = 4 }) {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: `repeat(${Math.min(count, 4)}, 1fr)` }, gap: 3 }}>
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i}>
          <CardContent>
            <Skeleton variant="text" width="60%" height={24} />
            <Skeleton variant="text" width="40%" height={40} sx={{ mt: 1 }} />
            <Skeleton variant="text" width="30%" height={20} sx={{ mt: 1 }} />
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}

export function ChartSkeleton({ height = 300 }) {
  return (
    <Card>
      <CardContent>
        <Skeleton variant="text" width="30%" height={28} sx={{ mb: 2 }} />
        <Skeleton variant="rectangular" height={height} sx={{ borderRadius: 1 }} />
      </CardContent>
    </Card>
  );
}
