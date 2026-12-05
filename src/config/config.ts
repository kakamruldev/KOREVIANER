import dotenv from "dotenv";
import path from "path";
dotenv.config({
  path: path.join(process.cwd(), ".env"),
});

const config = {
  port: process.env.PORT as string,
  DATABASE_URL_POOLED:process.env.DATABASE_URL_POOLED as string,
  
};



export default config