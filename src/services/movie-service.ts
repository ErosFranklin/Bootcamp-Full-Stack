import {BadRequestException, ConflictException, NotFoundException} from '../middlewares/http-exception.js'
import type { MovieRepository } from '../repositories/movie-repository.js'
import type { DirectorRepository } from '../repositories/director-repository.js'
import logger from '../logger/logger.js'

export default class MovieService{
    constructor(
        private movieRepository: MovieRepository,
        private directorRepository: DirectorRepository
    ){}

    async createMovie(title:string, description:string, releaseYear:number, genre:string, directorId:string){
        logger.info(`Creating movie: ${title}`)
        if(!directorId || !directorId.trim()){
            throw new BadRequestException('Director ID is required')
        }
        const director = await this.directorRepository.findDirectorById(directorId)
        if(!director){
            logger.warn(`Director with id ${directorId} not found`)
            throw new NotFoundException('Director not found')
        }
        const existingMovie = await this.movieRepository.findByTitleYearAndDirector(title, releaseYear, directorId)
        if(existingMovie){
            logger.warn('Movie with the same title, year and director already exists')
            throw new ConflictException('Movie already exists for this director and year')
        }
        logger.info(`Movie created successfully: ${title}`)
        return this.movieRepository.createMovie(title, description, releaseYear, genre, directorId)
    }

    async findAllMovies(filters?: {
        title?: string
        genre?: string
        releaseYear?: number
    }){
        logger.info(`Finding all movies with filters: ${JSON.stringify(filters)}`)
        return this.movieRepository.findAllMovies(filters)
    }

    async findMovieById(id:string){
        logger.info(`Finding movie by id: ${id}`)
        if(!id || !id.trim()){
            throw new BadRequestException('Movie ID is required')
        }
        const movie = await this.movieRepository.findMovieById(id)
        if(!movie){
            logger.warn(`Movie with id ${id} not found`)
            throw new NotFoundException('Movie not found')
        }
        logger.info(`Movie with id ${id} found`)
        return movie
    }

    async updateMovie(id:string, title:string, description:string, releaseYear:number, genre:string, directorId:string){
        logger.info(`Updating movie ${title}`)
        if(!id || !id.trim()){
            throw new BadRequestException('Movie ID is required')
        }
        const movie = await this.movieRepository.findMovieById(id)
        if(!movie){
            logger.warn(`Movie with id ${id} not found`)
            throw new NotFoundException('Movie not found')
        }
        const director = await this.directorRepository.findDirectorById(directorId)
        if(!director){
            logger.warn(`Director with id ${directorId} not found`)
            throw new NotFoundException('Director not found')
        }
        const existingMovie = await this.movieRepository.findByTitleYearAndDirector(title, releaseYear, directorId)
        if(existingMovie && existingMovie.id !== id){
            logger.warn(`Movie with title ${title}, year ${releaseYear}, and director ${directorId} already exists`)
            throw new ConflictException('Another movie with the same title, year and director already exists')
        }
        logger.info(`Movie updated successfully: ${title}`)   
        return this.movieRepository.updateMovie(id, title, description, releaseYear, genre, directorId)
    }

    async deleteMovie(id:string){
        logger.info(`Deleting movie with id: ${id}`)
        if(!id || !id.trim()){
            throw new BadRequestException('Movie ID is required')
        }
        const movie = await this.movieRepository.findMovieById(id)
        if(!movie){
            logger.warn(`Movie with id ${id} not found`)
            throw new NotFoundException('Movie not found')
        }
        logger.info(`Movie with id ${id} deleted successfully`)
        return this.movieRepository.deleteMovie(id)
    }

}