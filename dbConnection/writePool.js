import { Pool } from "pg";
import dotnev from "dotenv"

dotnev.config()

export const writePool = new Pool({

    host: process.env.DATABASE_HOST,

    user: process.env.DATABASE_USER,

    database: process.env.DATABASE_NAME,

    port: process.env.PRIMARY_DB_PORT
})

export default {
    query: (text, params) => writePool.query(text, params),
};
