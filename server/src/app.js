import express from 'express';
import cors from 'cors';
import horsesRouter from './routes/horses.js';
import jockeysRouter from './routes/jockeys.js';
import surfacesRouter from './routes/surfaces.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/horses', horsesRouter);
app.use('/api/jockeys', jockeysRouter);
app.use('/api/surfaces', surfacesRouter);

export default app;