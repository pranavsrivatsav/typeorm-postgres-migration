import "reflect-metadata";
import express from "express";
import { AppDataSource } from "./data-source";
import placeRouter from "./routes/place";

const app = express();
app.use(express.json());

app.use("/places", placeRouter);

AppDataSource.initialize()
  .then(() => {
    console.log("Database connected");
    app.listen(3000, () =>
      console.log("Server running on http://localhost:3000"),
    );
  })
  .catch((err) => {
    console.error("Failed to connect to database:", err);
    process.exit(1);
  });
