const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const { USERS, generateAnalytics } = require('./mockData.cjs');

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'dashboard-secret-key-dev';

app.use(cors());
app.use(express.json());

function authenticate(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No token provided' });
  }
  try {
    req.user = jwt.verify(header.split(' ')[1], JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
}

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password || password.length < 4) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }

  const role = email.includes('admin') ? 'admin' : 'user';
  const name = email.split('@')[0].replace(/\./g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  const token = jwt.sign({ sub: email, role }, JWT_SECRET, { expiresIn: '24h' });

  res.json({
    token,
    user: { id: 1, name, email, role, avatar: null },
  });
});

app.get('/api/users', authenticate, (req, res) => {
  const {
    page = '1',
    limit = '10',
    search = '',
    role = '',
    status = '',
    sortBy = 'name',
    sortOrder = 'asc',
  } = req.query;

  let filtered = [...USERS];

  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    );
  }

  if (role) filtered = filtered.filter((u) => u.role === role);

  if (status) filtered = filtered.filter((u) => u.status === status);

  filtered.sort((a, b) => {
    const valA = a[sortBy] || '';
    const valB = b[sortBy] || '';
    const cmp = typeof valA === 'string' ? valA.localeCompare(valB) : valA - valB;
    return sortOrder === 'asc' ? cmp : -cmp;
  });

  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);
  const total = filtered.length;
  const start = (pageNum - 1) * limitNum;
  const paginated = filtered.slice(start, start + limitNum);

  res.json({
    users: paginated,
    total,
    page: pageNum,
    limit: limitNum,
    totalPages: Math.ceil(total / limitNum),
  });
});

app.get('/api/analytics', authenticate, (req, res) => {
  const { period = '7d' } = req.query;
  res.json(generateAnalytics(period));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`API base: http://localhost:${PORT}/api`);
});
