import type { NextFunction, Request, Response } from "express"
import{
    HttpException,
    InternalServerErrorException
} from "./http-exception.js"

export const errorMiddleware = (err:unknown, _req:Request, res:Response, _next:NextFunction) => {
    if(err instanceof HttpException){
        return res.status(err.statusCode).json(err.toJson())
    }
    const internalError = new InternalServerErrorException()
    return res.status(internalError.statusCode).json(internalError.toJson())

}