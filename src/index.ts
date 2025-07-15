import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";

import { config, corsOptions } from "@config";
import { AppDataSource } from "@data-source";
import { errorMiddleware, serverErrorMiddleware } from "@middlewares";
import { main as initMicroservices } from "@plugins";

const app = express();
const PORT = config.port;

dotenv.config();

app.use(express.json());
app.use(cookieParser());
app.use(cors(corsOptions));

app.use(errorMiddleware as express.ErrorRequestHandler);

async function startServer() {
  try {
    await AppDataSource.initialize();

    await initMicroservices();

    app.listen(PORT, () => {
      console.log("🚀 Users Service is running on http://localhost:" + PORT);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

app.use(serverErrorMiddleware);

startServer();
