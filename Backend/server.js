
const dns = require("node:dns");

// Fix MongoDB SRV DNS resolution
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const dotenv = require("dotenv");

// Load environment variables
dotenv.config({ path: "./config/config.env" });

const app = require("./app");
const connectDatabase = require("./config/database");

const PORT = process.env.PORT || 8080;

// Connect MongoDB before starting Express
const startServer = async () => {
    try {
        await connectDatabase();

        app.listen(PORT, () => {
            console.log(`Server is running on Port: ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();

