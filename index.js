import Fastify from "fastify";
import cors from "@fastify/cors"
import taskRoute from "./routes/taskRoute.js"
import replicationRoute from "./routes/replicationRoutes.js"
import dotenv from "dotenv"

const fastify = Fastify({
    logger: true //automatica logging in fastify
})

dotenv.config()

//register cors

await fastify.register(cors, {
    origin: "*"
})

fastify.get("/", async (request, ready) => {
    return { message: "Hello World" }
})

fastify.register(taskRoute, { prefix: "/api" })
fastify.register(replicationRoute, { prefix: "/rep" })


fastify.listen({ port: process.env.PORT || 8000 }, (err, address) => {
    if (err) {
        fastify.log.error(err)
        process.exit(1)
    }
    fastify.log.info(`server started listening on port ${address}`)
})