import dbConnect from "../dbConnection/dbConnect.js";

export const createTableController = async (request, reply) => {
    try {
        const createTableQuery = `
      CREATE TABLE IF NOT EXISTS city(
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL
      )
    `;

        await dbConnect.query(createTableQuery);

        return reply.code(201).send({
            success: true,
            message: "City table created successfully",
        });
    } catch (e) {
        console.error(e);
        return reply.code(500).send({ success: false, message: "Server Error", error: e.message });
    }
};

export const addCity = async (request, reply) => {
    try {
        const { city } = request.body;

        if (!city) {
            return reply.code(400).send({ success: false, message: "City name is required" });
        }

        const query = await dbConnect.query(
            "INSERT INTO city (name) VALUES ($1) RETURNING *",
            [city]
        );

        return reply.code(201).send({
            success: true,
            message: "City name added successfully",
            data: query.rows[0],
        });
    } catch (e) {
        console.error(e);
        return reply.code(500).send({ success: false, message: "Server Error", error: e.message });
    }
};

export const updateCityName = async (request, reply) => {
    try {
        const { id, city } = request.body;

        if (!id || !city) {
            return reply.code(400).send({ success: false, message: "City name or Id is required" });
        }

        const result = await dbConnect.query(
            "UPDATE City SET name = $1 WHERE id = $2 RETURNING *",
            [city, Number(id)]
        );

        return reply.code(201).send({
            success: true,
            message: "City name updated successfully",
            data: result.rows[0],
        });
    } catch (e) {
        console.error(e);
        return reply.code(500).send({ success: false, message: "Server Error", error: e.message });
    }
};
