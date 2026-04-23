import type {Request, Response, NextFunction} from 'express'
import movieService from '../services/movie-service.js';
import  type {CreateMovieDto, MovieFiltersDto, UpdateMovieDto} from '../models/movieDTO.js';
import logger from '../logger/logger.js';

export default class MovieController{
    constructor(private movieService:movieService){}

    async createMovie(req: Request, res: Response, next: NextFunction){
        try{
            const dtoMovie = req.body as CreateMovieDto
            const newMovie = await this.movieService.createMovie(dtoMovie.title, dtoMovie.description ?? '', dtoMovie.releaseYear, dtoMovie.genre, dtoMovie.directorId)
            logger.info(`Movie ${newMovie.title} created`)
            res.status(201).json(newMovie)
        }catch(error){
            logger.error(`Error creating movie: ${error instanceof Error ? error.message : String(error)}`)
            next(error)
        }
    }
    async findAllMovies(req: Request, res: Response, next: NextFunction){
        try{
           const filters: MovieFiltersDto = {
                title: req.query.title as string | undefined,
                genre: req.query.genre as string | undefined,
                releaseYear: req.query.releaseYear ? Number(req.query.releaseYear) : undefined
            }
            const movies = await this.movieService.findAllMovies(filters)
            logger.info(`Retrieved all movies, count: ${movies.length}`)
            res.status(200).json(movies)
        }catch(error){
            logger.error(`Error finding all movies: ${error instanceof Error ? error.message : String(error)}`)
            next(error)
        }
    }

    async findMovieById(req: Request, res: Response, next: NextFunction){
        try{
            const id = req.params.id as string
            const movie = await this.movieService.findMovieById(id)
            logger.info(`Retrieved movie with id: ${id}`)
            res.status(200).json(movie)
        }catch(error){
            logger.error(`Error finding movie by id: ${error instanceof Error ? error.message : String(error)}`)
            next(error)
        }
    }

    async updateMovie(req: Request, res: Response, next: NextFunction){
        try{
            const id = req.params.id as string
            const dtoMovie = req.body as UpdateMovieDto
            const movieUpdated = await this.movieService.updateMovie(id, dtoMovie.title, dtoMovie.description ?? '', dtoMovie.releaseYear, dtoMovie.genre, dtoMovie.directorId)
            logger.info(`Movie with id: ${id} updated`)
            res.status(200).json(movieUpdated)
        }catch(error){
            logger.error(`Error updating movie: ${error instanceof Error ? error.message : String(error)}`)
            next(error)
        }
    }

    async deleteMovie(req: Request, res: Response, next: NextFunction){
        try{
            const id = req.params.id as string
            await this.movieService.deleteMovie(id)
            logger.info(`Movie with id: ${id} deleted`)
            res.status(200).json({message:'Movie deleted sucessfully'})
        }catch(error){
            logger.error(`Error deleting movie: ${error instanceof Error ? error.message : String(error)}`)
            next(error)
        }
    }

}