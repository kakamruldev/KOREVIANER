import dotenv from "dotenv";
import path from "path";
dotenv.config({
  path: path.join(process.cwd(), ".env"),
});

const config = {
  port: process.env.PORT as string,
  DATABASE_URL_POOLED:process.env.DATABASE_URL_POOLED as string,
  JWT_SECRET_TOKEN : process.env.JWT_SECRET_KEY as string,
};



export default config