// import { neon } from "@neondatabase/serverless";
// import dotenv from "dotenv";

// dotenv.config();

// const connectionString = process.env.DATABASE_URL;

// const sql = neon(connectionString);

// export default sql

import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "stockly",
    password: "yasir@786",
    port: 5432
});

export default pool;