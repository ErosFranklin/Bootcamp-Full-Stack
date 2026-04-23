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
    async findAllMovies(req: Request, res: Response, next: NextFunction){
        try{
            const filters = {
                title: req.query.title as string,
                genre: req.query.genre as string,
                releaseYear: req.query.releaseYear ? Number(req.query.releaseYear) : undefined
            }
            const movies = await this.movieService.findAllMovies(filters)
            res.status(200).json(movies)
        }catch(error){
            next(error)
        }
    }

    async findMovieById(req: Request, res: Response, next: NextFunction){
        try{
            const id = req.params.id as string
            const movie = await this.movieService.findMovieById(id)
            res.status(200).json(movie)
        }catch(error){
            next(error)
        }
    }

    async updateMovie(req: Request, res: Response, next: NextFunction){
        try{
            const id = req.params.id as string
            const { title, description, releaseYear, genre, directorId } = req.body
            const movieUpdated = await this.movieService.updateMovie(id, title, description, releaseYear, genre, directorId)
            res.status(200).json(movieUpdated)
        }catch(error){
            next(error)
        }
    }

    async deleteMovie(req: Request, res: Response, next: NextFunction){
        try{
            const id = req.params.id as string
            await this.movieService.deleteMovie(id)
            res.status(200).json({message:'Movie deleted sucessfully'})
        }catch(error){
            next(error)
        }
    }

}