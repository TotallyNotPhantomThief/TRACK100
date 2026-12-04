import 'dotenv/config';
import pg from 'pg';
//set bigint to be as normal integer
pg.types.setTypeParser(20, (value) => parseInt(value, 10)); 
const pool = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
});
export default pool;

