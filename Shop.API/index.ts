import express, { Express } from "express";
import { Connection } from "mysql2/promise";
import { commentsRouter } from "./src/api/comments-api"
import { productsRouter } from "./src/api/products-api";
import { authRouter } from "./src/api/auth-api";
import os from "os"; // Импортируем системный модуль Node.js

export let connection: Connection;

export default function (dbConnection: Connection): Express {
  const app = express();
  app.use(express.json());

  connection = dbConnection;

  app.use("/comments", commentsRouter);
  app.use("/products", productsRouter);
  app.use("/auth", authRouter);

  
  console.log(`==================================================`);
  console.log(`💻 Разработка и локальная сборка: Аскар Сергалиев`);
  console.log(`💿 ОС компьютера: ${os.type()} (${os.arch()}) - Версия: ${os.release()}`);
  console.log(`🟢 Платформа Node.js: ${process.version}`);
  console.log(`==================================================`);

  return app;
}