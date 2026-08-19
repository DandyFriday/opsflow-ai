// import express, { Application } from "express";
// import compression from "compression";
// import cookieParser from "cookie-parser";
// import cors from "cors";
// import helmet from "helmet";
// import morgan from "morgan";

// const app: Application = express();

// // Core middleware
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Security & performance
// app.use(cors());
// app.use(helmet());
// app.use(compression());

// // Cookies
// app.use(cookieParser());

// // HTTP request logging
// app.use(morgan("dev"));

// // Temporary health endpoint
// app.get("/health", (_req, res) => {
//     return res.status(200).json({
//         success: true,
//         message: "OpsFlow AI API is running Perfectly",
//         version: "1.0.0"
//     });
// });

// export default app;




import express, { Application } from "express";
import compression from "compression";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

const app: Application = express();

// Parse incoming requests
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Security & performance
app.use(cors());
app.use(helmet());
app.use(compression());

// Cookies
app.use(cookieParser());

// Request logger
app.use(morgan("dev"));

// Health check
app.get("/health", (_req, res) => {
    return res.status(200).json({
        success: true,
        message: "THIS IS MY NEW HEALTH MESSAGE",
        version: "1.0.0"
    });
});

export default app;