import type { NextFunction, Request, Response } from "express"
import{
    HttpException,
    InternalServerErrorException
} from "./http-exception.js"

export const errorMiddleware = (err:unknown, _req:Request, res:Response, _next:NextFunction) => {
    if(err instanceof HttpException){
        return res.status(err.statusCode).json(err.toJson())
    }
    const errorResponse = new InternalServerErrorException().toJson()
    return res.status(errorResponse.statusCode).json(errorResponse)
}