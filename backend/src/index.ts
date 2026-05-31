// Starts the Express API server for the counselor action center.
import cors from "cors";
import express from "express";
import studentsRouter from "./routes/students";
import tasksRouter from "./routes/tasks";

const app = express();
const port = Number(process.env.PORT) || 3001;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use(studentsRouter);
app.use(tasksRouter);

app.listen(port, () => {
  console.log(`Counselor Student Action Center API listening on port ${port}`);
});
