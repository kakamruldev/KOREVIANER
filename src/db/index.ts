import  config  from "../config/config";
import { Pool } from "pg";

export const pool = new Pool({
    connectionString: config.DATABASE_URL_POOLED
    
})


export const initDB = async()=>{
    try {
        await pool.query(  `
            CREATE TABLE IF NOT EXISTS users(
            
            
            )
            `)
        
    } catch (error) {
        
    }
}