import express, { json, type Request, type Response, } from "express";

const app = express();

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    status: true,
    message: "get message Successful!",
  });
});

export default app;
