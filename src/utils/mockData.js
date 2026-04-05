const firstNames = ['James', 'Mary', 'Robert', 'Patricia', 'John', 'Jennifer', 'Michael', 'Linda', 'David', 'Elizabeth', 'William', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Christopher', 'Karen', 'Charles', 'Lisa', 'Daniel', 'Nancy', 'Matthew', 'Betty', 'Anthony', 'Margaret', 'Mark', 'Sandra', 'Steven', 'Ashley', 'Paul', 'Dorothy', 'Andrew', 'Kimberly', 'Joshua', 'Emily', 'Kenneth', 'Donna', 'Kevin', 'Michelle', 'Brian', 'Carol', 'George', 'Amanda', 'Timothy', 'Melissa', 'Ronald', 'Deborah'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson'];
const departments = ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'Design', 'Support'];
const roles = ['admin', 'user', 'editor', 'viewer'];
const statuses = ['active', 'inactive', 'suspended'];

function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return s / 2147483647;
  };
}

export function generateMockUsers(count = 200) {
  const rand = seededRandom(42);
  const users = [];
  for (let i = 1; i <= count; i++) {
    const first = firstNames[Math.floor(rand() * firstNames.length)];
    const last = lastNames[Math.floor(rand() * lastNames.length)];
    users.push({
      id: i,
      name: `${first} ${last}`,
      email: `${first.toLowerCase()}.${last.toLowerCase()}${i}@company.com`,
      role: roles[Math.floor(rand() * roles.length)],
      status: statuses[Math.floor(rand() * 10) < 7 ? 0 : Math.floor(rand() * 10) < 9 ? 1 : 2],
      department: departments[Math.floor(rand() * departments.length)],
      joinDate: new Date(2022, Math.floor(rand() * 36), Math.floor(rand() * 28) + 1).toISOString().split('T')[0],
      lastActive: new Date(2026, 2, Math.floor(rand() * 28) + 1).toISOString().split('T')[0],
    });
  }
  return users;
}

export function generateAnalyticsData(period = '7d') {
  const days = period === '30d' ? 30 : period === '90d' ? 90 : 7;

  const revenueChart = [];
  const userActivityChart = [];
  const rand = seededRandom(100 + days);

  for (let i = days; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const label = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    revenueChart.push({
      date: label,
      revenue: Math.round(3000 + rand() * 7000),
      expenses: Math.round(1500 + rand() * 3000),
      profit: Math.round(1000 + rand() * 4000),
    });

    userActivityChart.push({
      date: label,
      activeUsers: Math.round(200 + rand() * 800),
      newUsers: Math.round(10 + rand() * 90),
      sessions: Math.round(500 + rand() * 2000),
    });
  }

  const trafficSources = [
    { name: 'Direct', value: Math.round(2000 + rand() * 3000), color: '#1976d2' },
    { name: 'Organic Search', value: Math.round(3000 + rand() * 4000), color: '#2e7d32' },
    { name: 'Referral', value: Math.round(1000 + rand() * 2000), color: '#ed6c02' },
    { name: 'Social Media', value: Math.round(800 + rand() * 1500), color: '#9c27b0' },
    { name: 'Email', value: Math.round(500 + rand() * 1000), color: '#d32f2f' },
  ];

  const topProducts = [
    { name: 'Pro Plan', sales: Math.round(300 + rand() * 500), revenue: Math.round(15000 + rand() * 25000) },
    { name: 'Enterprise', sales: Math.round(50 + rand() * 100), revenue: Math.round(50000 + rand() * 80000) },
    { name: 'Starter', sales: Math.round(800 + rand() * 1200), revenue: Math.round(8000 + rand() * 12000) },
    { name: 'Add-ons', sales: Math.round(400 + rand() * 600), revenue: Math.round(4000 + rand() * 6000) },
    { name: 'Consulting', sales: Math.round(20 + rand() * 40), revenue: Math.round(20000 + rand() * 40000) },
  ];

  return {
    overview: {
      totalUsers: Math.round(12500 + rand() * 2000),
      activeUsers: Math.round(8500 + rand() * 1500),
      revenue: Math.round(125000 + rand() * 50000),
      growth: +(5 + rand() * 15).toFixed(1),
    },
    revenueChart,
    userActivityChart,
    trafficSources,
    topProducts,
  };
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
}

export function formatNumber(value) {
  return new Intl.NumberFormat('en-US').format(value);
}
