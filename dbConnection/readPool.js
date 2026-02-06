import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

const replicaPools = [
    {
        name: process.env.REPLICA1_DB_NAME,
        pool: new Pool({
            host: process.env.DATABASE_HOST,
            port: process.env.REPLICA1_DB_PORT,
            user: process.env.DATABASE_USER,
            database: process.env.DATABASE_NAME,
        }),
    },
    {
        name: process.env.REPLICA2_DB_NAME,
        pool: new Pool({
            host: process.env.DATABASE_HOST,
            port: process.env.REPLICA2_DB_PORT,
            user: process.env.DATABASE_USER,
            database: process.env.DATABASE_NAME,
        }),
    }
];

let i = 0;

export const getReadPool = () => {

    const healthyReplicaPools = replicaPools.filter(p => !p.ending)

    if (healthyReplicaPools.length === 0) {
        throw new Error("no healthy replica is there")
    }
    const pool = replicaPools[i % replicaPools.length];
    i++;
    return pool;
};
