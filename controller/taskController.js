import dbConnect from "../dbConnection/dbConnect.js";

export const addTaskController = async (request, reply) => {
    try {
        const { name } = request.body;

        if (!name) {
            return reply.code(400).send({ success: false, message: "Task name is required" });
        }

        const result = await dbConnect.query(
            "INSERT INTO Task (name) VALUES ($1) RETURNING *",
            [name]
        );

        return reply.code(201).send({
            success: true,
            message: "Task Added Successfully",
            task: result.rows[0],
        });

    } catch (e) {
        console.error(e);
        return reply.code(500).send({ success: false, message: "Server Error", error: e.message });
    }
};
