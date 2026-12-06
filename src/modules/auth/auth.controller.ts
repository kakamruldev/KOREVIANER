import { Request, Response } from "express";
import sendResponse from "../../utils/sendResponse";
import { authService } from "./auth.service";

const authRegister = async (req: Request, res: Response) => {
  try {
    const result = await authService.authRegisterIntoDB(req.body);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Registered successfully!",
      data: result,
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 401,
      success: false,
      message: "unauthorized!",
      error: error,
    });
  }
};

const authRegisterGet = async (req: Request, res: Response) => {
  try {
    const result = await authService.getAuthRegisterIntoDB();
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "find successfully!",
      data: result,
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 500,
      success: false,
      message: "Not Find!",
      error: error,
    });
  }
};

const authLogin = async (req: Request, res: Response) => {
    try {
        const result = await authService.authLoginUserIntoDB(req.body)
    sendResponse(res,{
        statusCode:200,
        success:true,
        message:"login successfully!",
        data:result
    })
    } catch (error:any) {
        sendResponse(res,{
            statusCode:500,
            success:false,
            message:"Invalid!",
            error:error.message
        })
        
    }
}

export const authController = { authRegister, authRegisterGet,authLogin };
