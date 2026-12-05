import Router, { Request, Response } from "express"
const router = Router()
// GET /api/v1/users
router.get("/users",(req:Request,res:Response)=>{
    res.status(200).json({
    status: true,
    message: "hit",
  });
})



export const userRoute = router