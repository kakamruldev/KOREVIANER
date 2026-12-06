import config from "../../config/config";
import { pool } from "../../db";
import { IRegister, IUser } from "./auth.interface";
import bcypt from "bcrypt";
import jwt from "jsonwebtoken";

const authRegisterIntoDB = async (payload: IRegister) => {
  const { name, email, password, organization_name } = payload;
  const hash = await bcypt.hash(password, 10);
  const result = await pool.query(
    `
    INSERT INTO users (name,email,password ,organization_name)
    VALUES ($1,$2,$3,$4)
    RETURNING *
    `,
    [name, email, hash, organization_name],
  );
  console.log(result.rows[0]);

  return result.rows[0];
};

const getAuthRegisterIntoDB = async () => {
  const result = await pool.query(`
        SELECT * FROM users
        `);
  console.log(result.rows);
  return (await result).rows;
};

const authLoginUserIntoDB = async (payload: IUser) => {
  const { email, password } = payload;
  const result = await pool.query(
    `
        SELECT * FROM users
        WHERE email = $1
        `,
    [email],
  );
  const user = result.rows[0];
  // ============== Compare Bcypt ==============
  const isPasswordMatch = await bcypt.compare(
    password,
    user.password,
  );
  if(!isPasswordMatch || !user){
    throw new Error("Invalid email or password")
  }

  // ============== GENERATE TOKEN =============
  
  const jwtPayload = {
    email: user.email,
    organization_name: user.organization_name,
  };
  const token = jwt.sign(jwtPayload, config.JWT_SECRET_TOKEN, {
    expiresIn: "1d",
  });
  console.log(token);
  return {token,jwtPayload}
};

export const authService = {
  authRegisterIntoDB,
  getAuthRegisterIntoDB,
  authLoginUserIntoDB,
};
