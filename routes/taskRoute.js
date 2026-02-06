import { addTaskController } from "../controller/taskController.js";
import { addCity, createTableController, updateCityName } from "../controller/createTableController.js";

export default async function taskRoute(fastify, opts) {
    fastify.post("/add-task", addTaskController);
    fastify.post("/create-table", createTableController);
    fastify.post("/add-city-name", addCity);
    fastify.post("/update-city-name", updateCityName);
}
