import { pool } from "../../db";
import { IRegister } from "./auth.interface";
import bcypt from "bcrypt"
const authRegisterIntoDB = async (payload: IRegister) => {
  const { name, email, password, organization_name } = payload;
const hash = await bcypt.hash(password,10)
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
  const result =await pool.query(`
        SELECT * FROM users
        `);
        console.log(result.rows)
  return (await result).rows;
};

export const authService = { authRegisterIntoDB, getAuthRegisterIntoDB };
