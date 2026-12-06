import express, { json, type Request, type Response, } from "express";
import { userRoute } from "./modules/users/user.router";
import { authRoute } from "./modules/auth/auth.router";


const app = express();

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    status: true,
    message: "get message Successful!",
  });
});


app.use("/api/v1",authRoute)
app.use("/api/v1",userRoute)

export default app;
