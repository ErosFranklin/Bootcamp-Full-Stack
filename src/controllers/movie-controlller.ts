import type {Request, Response, NextFunction} from 'express'
import movieService from '../services/movie-service.js';

export default class MovieController{
    constructor(private movieService:movieService){}

    async createMovie(req: Request, res: Response, next: NextFunction){
        try{
            const { title, description, releaseYear, genre, directorId } = req.body
            const newMovie = await this.movieService.createMovie(title, description, releaseYear, genre, directorId)
            res.status(201).json(newMovie)
        }catch(error){
            next(error)
        }
    }
