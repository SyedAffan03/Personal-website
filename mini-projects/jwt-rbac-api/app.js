import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

// Demo data lives in memory so the project runs without a database.
export function createApp(secret) {
  const users = [
    { email: 'manager@example.com', role: 'manager', hash: bcrypt.hashSync('manager123', 10) },
    { email: 'tester@example.com', role: 'tester', hash: bcrypt.hashSync('tester123', 10) },
  ];
  const tickets = [];
  const app = express();
  app.use(express.json());

  const allow = (...roles) => (req, res, next) => {
    try {
      req.user = jwt.verify((req.headers.authorization || '').replace('Bearer ', ''), secret);
    } catch {
      return res.status(401).json({ error: 'Sign in first' });
    }
    if (!roles.includes(req.user.role)) return res.status(403).json({ error: 'Not allowed for your role' });
    next();
  };

  app.post('/login', async (req, res) => {
    const { email, password } = req.body ?? {};
    const user = users.find((u) => u.email === email);
    if (!user || !(await bcrypt.compare(String(password), user.hash)))
      return res.status(401).json({ error: 'Wrong email or password' });
    res.json({ token: jwt.sign({ email, role: user.role }, secret, { expiresIn: '1h' }) });
  });

  app.get('/tickets', allow('manager', 'tester'), (req, res) => res.json(tickets));

  app.post('/tickets', allow('tester', 'manager'), (req, res) => {
    const title = req.body?.title?.trim?.();
    if (!title) return res.status(400).json({ error: 'title is required' });
    const ticket = { id: tickets.length + 1, title, by: req.user.email, status: 'open' };
    tickets.push(ticket);
    res.status(201).json(ticket);
  });

  app.patch('/tickets/:id/close', allow('manager'), (req, res) => {
    const ticket = tickets.find((t) => t.id === Number(req.params.id));
    if (!ticket) return res.status(404).json({ error: 'No such ticket' });
    ticket.status = 'closed';
    res.json(ticket);
  });

  return app;
}
