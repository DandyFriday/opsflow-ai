import app from "./app";
import { env } from "./config";
import { connectDatabase } from "./database";

const PORT = env.PORT || 5000;

const startServer = async (): Promise<void> => {
    console.log("🔥 server.ts is executing...");

    try {
        console.log("⏳ Attempting to connect to MongoDB Atlas...");

        await connectDatabase();

        console.log("✅ Database connection completed.");

        app.listen(PORT, () => {
            console.log("==================================");
            console.log("🚀 OpsFlow AI Backend Started");
            console.log(`🌍 Environment : ${env.NODE_ENV}`);
            console.log(`📡 Server      : http://localhost:${PORT}`);
            console.log("==================================");
        });

    } catch (error) {
        console.error("❌ Failed to start server");
        console.error(error);
        process.exit(1);
    }
};

startServer();