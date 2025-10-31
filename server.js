import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

// simple in-memory state
let mem = { pageViews: 0, writes: 0 };

app.use(express.json());
app.use(express.static('public'));

// count a page view for the homepage
app.get('/', (req, res, next) => {
  mem.pageViews++;
  next();
});

// GET: return server time
app.get('/api/time', (_req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

// POST: increment a counter
app.post('/api/write', (_req, res) => {
  mem.writes++;
  res.json({ ok: true, total: mem.writes });
});

// handy metrics endpoint for filming
app.get('/api/metrics', (_req, res) => {
  res.json({ pageViews: mem.pageViews, writes: mem.writes });
});

app.listen(PORT, () => console.log(`Listening on ${PORT}`));
