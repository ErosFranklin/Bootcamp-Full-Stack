import type {Request, Response, NextFunction} from 'express'
import directorService from '../services/director-service.js';
import type { CreateDirectorDto, UpdateDirectorDto } from '../models/directorDTO.js';

export default class DirectorController{
    constructor(private directorService:directorService){}  

    async createDirector(req: Request, res: Response, next: NextFunction){
        try{
            const dtoDirector = req.body as CreateDirectorDto
            const newDirector = await this.directorService.createDirector(dtoDirector.name)
            res.status(201).json(newDirector)
        }catch(error){
            next(error)
        }
    }
    async findAllDirectors(_req: Request, res: Response, next: NextFunction){
        try{
            const directors = await this.directorService.findAllDirectors()
            res.status(200).json(directors)
        }catch(error){
            next(error)
        }
    }

    async findDirectorById(req: Request, res: Response, next: NextFunction){
        try{
            const id = req.params.id as string
            const director = await this.directorService.findDirectorById(id)
            res.status(200).json(director)
        }catch(error){
            next(error)
        }
    }
    async updateDirector(req: Request, res: Response, next: NextFunction){
        try{
            const id = req.params.id as string
            const dtoDirector = req.body as UpdateDirectorDto
            const updatedDirector = await this.directorService.updateDirector(id, dtoDirector.name)
            res.status(200).json(updatedDirector)
        }catch(error){
            next(error)
        }
    }

    async deleteDirector(req: Request, res: Response, next: NextFunction){ 
        try{
            const id = req.params.id as string
            await this.directorService.deleteDirector(id)
            res.status(200).json({message:'Director deleted sucessfully'})
        }catch(error){
            next(error)
        }
    }

    async getDirectorMovies(req: Request, res: Response, next: NextFunction){
        try{
            const id = req.params.id as string
            const movies = await this.directorService.getDirectorMovies(id)
            res.status(200).json(movies)
        }catch(error){
            next(error)
        }   
    }

}