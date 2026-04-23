import type { NextFunction, Request, Response } from "express"
import logger from '../logger/logger.js'
import{
    HttpException,
    InternalServerErrorException
} from "./http-exception.js"

export const errorMiddleware = (err:unknown, _req:Request, res:Response, _next:NextFunction) => {
    if(err instanceof HttpException){
        logger.error(`HttpException: ${err.message}, StatusCode: ${err.statusCode}`)
        return res.status(err.statusCode).json(err.toJson())
    }
    const internalError = new InternalServerErrorException()
    logger.error(`InternalServerError: ${internalError.message}, StatusCode: ${internalError.statusCode}`)
    return res.status(internalError.statusCode).json(internalError.toJson())
}