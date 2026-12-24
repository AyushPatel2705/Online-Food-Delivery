
const mongoose = require("mongoose");

const connectDatabase = async () => {
    try {
        const con = await mongoose.connect(process.env.DB_URI);

        console.log(
            `MongoDB Database Connected: ${con.connection.host}`
        );

    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);
        process.exit(1);
    }
};

module.exports = connectDatabase;
