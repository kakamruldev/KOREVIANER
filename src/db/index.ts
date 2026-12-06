import config from "../config/config";
import { Pool } from "pg";

export const pool = new Pool({
  connectionString: config.DATABASE_URL_POOLED,
});

export const initDB = async () => {
  try {
    (await pool.query(`
            CREATE TABLE IF NOT EXISTS users(
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            organization_name VARCHAR(255) NULL,
            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
            )
            `),
      console.log("DB connected!"));
  } catch (error) {
    error: error;
  }
};
