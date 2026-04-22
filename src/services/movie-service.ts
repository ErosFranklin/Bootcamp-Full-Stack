import {
    BadRequestException,
    ConflictException,
    NotFoundException
} from '../middlewares/http-exception.js'

import type { MovieRepository } from '../repositories/movie-repository.js'
import type { DirectorRepository } from '../repositories/director-repository.js'

export default class MovieService{
    constructor(
        private movieRepository: MovieRepository,
        private directorRepository: DirectorRepository
    ){}

    async createMovie(title:string, description:string, releaseYear:number, genre:string, directorId:string){
        if(!directorId || !directorId.trim()){
            throw new BadRequestException('Director ID is required')
        }
        const director = await this.directorRepository.findDirectorById(directorId)
        if(!director){
            throw new NotFoundException('Director not found')
        }
        const existingMovie = await this.movieRepository.findByTitleYearAndDirector(title, releaseYear, directorId)
        if(existingMovie){
            throw new ConflictException('Movie already exists for this director and year')
        }

        return this.movieRepository.createMovie(title, description, releaseYear, genre, directorId)
    }

    async findAllMovies(filters?: {
        title?: string
        genre?: string
        releaseYear?: number
    }){
        return this.movieRepository.findAllMovies(filters)
    }

    async findMovieById(id:string){
        if(!id || !id.trim()){
            throw new BadRequestException('Movie ID is required')
        }
        const movie = await this.movieRepository.findMovieById(id)
        if(!movie){
            throw new NotFoundException('Movie not found')
        }
        return movie
    }

    async updateMovie(id:string, title:string, description:string, releaseYear:number, genre:string, directorId:string){
        if(!id || !id.trim()){
            throw new BadRequestException('Movie ID is required')
        }
        const movie = await this.movieRepository.findMovieById(id)
        if(!movie){
            throw new NotFoundException('Movie not found')
        }
        const director = await this.directorRepository.findDirectorById(directorId)
        if(!director){
            throw new NotFoundException('Director not found')
        }
        const existingMovie = await this.movieRepository.findByTitleYearAndDirector(title, releaseYear, directorId)
        if(existingMovie && existingMovie.id !== id){
            throw new ConflictException('Another movie with the same title, year and director already exists')
        }
        return this.movieRepository.updateMovie(id, title, description, releaseYear, genre, directorId)
    }

    async deleteMovie(id:string){
        if(!id || !id.trim()){
            throw new BadRequestException('Movie ID is required')
        }
        const movie = await this.movieRepository.findMovieById(id)
        if(!movie){
            throw new NotFoundException('Movie not found')
        }
        return this.movieRepository.deleteMovie(id)
    }

}