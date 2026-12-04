import express from "express";
import cors from "cors";
import horsesRouter from "./Routes/horses.js";
const app = express();
app.use(cors());
app.use(express.json());
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});
app.use('/api/horses', horsesRouter);
export default app;