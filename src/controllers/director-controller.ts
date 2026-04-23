import type {Request, Response, NextFunction} from 'express'
import directorService from '../services/director-service.js';
import type { CreateDirectorDto, UpdateDirectorDto } from '../models/directorDTO.js';
import logger from '../logger/logger.js';

export default class DirectorController{
    constructor(private directorService:directorService){}  

    async createDirector(req: Request, res: Response, next: NextFunction){
        try{
            const dtoDirector = req.body as CreateDirectorDto
            const newDirector = await this.directorService.createDirector(dtoDirector.name)
            logger.info(`Director ${newDirector.name} created`)
            res.status(201).json(newDirector)
        }catch(error){
            logger.error(`Error creating director: ${error instanceof Error ? error.message : String(error)}`)
            next(error)
        }
    }
    async findAllDirectors(_req: Request, res: Response, next: NextFunction){
        try{
            const directors = await this.directorService.findAllDirectors()
            logger.info(`Retrieved all directors, count: ${directors.length}`)
            res.status(200).json(directors)
        }catch(error){
            logger.error(`Error retrieving directors: ${error instanceof Error ? error.message : String(error)}`)
            next(error)
        }
    }

    async findDirectorById(req: Request, res: Response, next: NextFunction){
        try{
            const id = req.params.id as string
            const director = await this.directorService.findDirectorById(id)
            logger.info(`Retrieved director with id: ${id}`)
            res.status(200).json(director)
        }catch(error){
            logger.error(`Error finding director by id: ${error instanceof Error ? error.message : String(error)}`)
            next(error)
        }
    }
    async updateDirector(req: Request, res: Response, next: NextFunction){
        try{
            const id = req.params.id as string
            const dtoDirector = req.body as UpdateDirectorDto
            const updatedDirector = await this.directorService.updateDirector(id, dtoDirector.name)
            logger.info(`Director with id: ${id} updated`)
            res.status(200).json(updatedDirector)
        }catch(error){
            logger.error(`Error updating director: ${error instanceof Error ? error.message : String(error)}`)
            next(error)
        }
    }

    async deleteDirector(req: Request, res: Response, next: NextFunction){ 
        try{
            const id = req.params.id as string
            await this.directorService.deleteDirector(id)
            logger.info(`Director with id: ${id} deleted`)
            res.status(200).json({message:'Director deleted sucessfully'})
        }catch(error){
            logger.error(`Error deleting director: ${error instanceof Error ? error.message : String(error)}`)
            next(error)
        }
    }

    async getDirectorMovies(req: Request, res: Response, next: NextFunction){
        try{
            const id = req.params.id as string
            const movies = await this.directorService.getDirectorMovies(id)
            logger.info(`Retrieved movies for director with id: ${id}, count: ${movies.length}`)
            res.status(200).json(movies)
        }catch(error){
            logger.error(`Error retrieving movies for director: ${error instanceof Error ? error.message : String(error)}`)
            next(error)
        }   
    }

}