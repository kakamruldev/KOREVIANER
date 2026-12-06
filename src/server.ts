import  config  from "./config/config";
import app from "./app";
import { initDB } from "./db";

initDB()


app.listen(config.port, () => {
  console.log(`server run at ${config.port}`);
});
