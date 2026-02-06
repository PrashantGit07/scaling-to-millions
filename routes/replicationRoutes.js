import { writingData, readFromDatabase } from "../controller/replicationTestingControllers.js"

export default async function replicationRoute(fastify, opts) {
    fastify.post("/insert-data", writingData)
    fastify.get("/read-data", readFromDatabase)
}