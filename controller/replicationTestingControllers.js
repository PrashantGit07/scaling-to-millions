import { writePool } from "../dbConnection/writePool.js";
import { getReadPool } from "../dbConnection/readPool.js";

let reqCounter = 0;
const readStats = {};

export const writingData = async (request, reply) => {
    try {
        const { name } = request.body;

        if (!name) {
            return reply.code(400).send({ success: false, message: "Task name is required" });
        }

        console.log("Write Pool Config:", {
            host: writePool.options.host,
            port: writePool.options.port,
            database: writePool.options.database,
            user: writePool.options.user,
        });

        const result = await writePool.query(
            "INSERT INTO task (name) VALUES ($1) RETURNING *",
            [name]
        );

        return reply.code(201).send({
            success: true,
            message: "Data written to primary",
            primary_port: process.env.PRIMARY_DB_PORT,
            data: result.rows[0],
        });
    } catch (e) {
        console.error(e);
        return reply.code(500).send({
            success: false,
            message: "Server Error",
            error: e.message,
            port: process.env.PRIMARY_DB_PORT,
        });
    }
};

export const readFromDatabase = async (request, reply) => {
    try {
        if (request.headers["x-force-primary"] === "true") {
            return reply.code(403).send({
                success: false,
                message: "Reading from PRIMARY is not allowed",
            });
        }

        reqCounter++;

        const replica = getReadPool();
        const pool = replica.pool;
        const replicaName = replica.name;
        const port = pool.options.port;

        readStats[replicaName] = (readStats[replicaName] || 0) + 1;

        console.log("-------------------------");
        console.log(`[READ #${reqCounter}]`);
        console.log(`→ Replica   : ${replicaName}`);
        console.log(`→ Port      : ${port}`);
        console.log(`→ Stats     : ${JSON.stringify(readStats)}`);

        const result = await pool.query(`
      SELECT
        inet_server_port() AS port,
        current_database() AS database,
        pg_is_in_recovery() AS is_replica,
        *
      FROM task
    `);

        return reply.code(200).send({
            success: true,
            message: "Data read from REPLICA",
            replica: replicaName,
            replica_port: port,
            data: result.rows,
        });
    } catch (e) {
        console.error(e);
        return reply.code(500).send({
            success: false,
            message: "Server Error",
            error: e.message,
        });
    }
};
