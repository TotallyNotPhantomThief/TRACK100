import dotenv from 'dotenv';
import { Pool } from 'pg';

dotenv.config();

const pool = new Pool({
  host: process.env.DB_HOST ,
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME || 'Track100',
  user: process.env.DB_USER ,
  password: process.env.DB_PASSWORD,
});

export default pool;