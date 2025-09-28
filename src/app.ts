import express, {Request, Response} from "express";
import createHttpError, { HttpError } from "http-errors";
import { config } from "./config/config";

const app = express();

//Routes
app.get("/", (req: Request, res: Response) => {
  throw createHttpError(400, "Something went wrong!");
  res.json({ message: "Hello, World!" });
});

//Global error handler
app.use((err: HttpError, req: Request, res: Response) => {
  const statusCode = err.status || 500;
  console.error(err.stack);

  return res.status(statusCode).json({ 
    message: err.message,
errorStack: config.env === "development" ? err.stack : '' 
  });
});

export default app;