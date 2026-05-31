// Starts the Express API server for the counselor action center.
import cors from "cors";
import type { ErrorRequestHandler, NextFunction, Request, Response } from "express";
import express from "express";
import morgan from "morgan";
import { v4 as uuidv4 } from "uuid";
import studentsRouter from "./routes/students";
import tasksRouter from "./routes/tasks";

const app = express();
const port = Number(process.env.PORT) || 3001;

interface RequestLocals extends Record<string, unknown> {
  requestId: string;
}

interface ErrorResponse {
  error: string;
  requestId: string;
}

function attachRequestId(_req: Request, res: Response<unknown, RequestLocals>, next: NextFunction) {
  res.locals.requestId = uuidv4();
  next();
}

// Logs request method, URL, status code, and response time.
app.use(morgan(":method :url :status :response-time ms"));
app.use(attachRequestId);
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use(studentsRouter);
app.use(tasksRouter);

const errorHandler: ErrorRequestHandler<unknown, ErrorResponse, unknown, unknown, RequestLocals> = (
  error,
  _req,
  res,
  _next,
) => {
  const requestId = res.locals.requestId;
  console.error("Unhandled request error", { requestId, error });
  res.status(500).json({ error: "Internal server error", requestId });
};

app.use(errorHandler);

if (process.env.NODE_ENV !== "test" && process.env.VITEST !== "true") {
  app.listen(port, () => {
    console.log(`Counselor Student Action Center API listening on port ${port}`);
  });
}

export default app;
