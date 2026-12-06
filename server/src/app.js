import express from 'express';
import cors from 'cors';
import horsesRouter from './routes/horses.js';
import jockeysRouter from './routes/jockeys.js';
import surfacesRouter from './routes/surfaces.js';
import rulesRouter from './routes/rules.js';
const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/rules', rulesRouter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/horses', horsesRouter);
app.use('/api/jockeys', jockeysRouter);
app.use('/api/surfaces', surfacesRouter);
app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
});
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});
export default app;