import {
    BadRequestException,
    ConflictException,
    NotFoundException
} from '../../src/middlewares/http-exception.js'

import MovieService from '../../src/services/movie-service.js'
import type { MovieRepository } from '../../src/repositories/movie-repository.js'
import type { DirectorRepository } from '../../src/repositories/director-repository.js'
import { jest } from '@jest/globals'

describe('MovieService',() => {
    let movieService: MovieService
    let movieRepositoryMock: jest.Mocked<MovieRepository>
    let directorRepositoryMock: jest.Mocked<DirectorRepository>

    const directorMock = { id: 'director-id', name: 'eros' }
    const movieMock = { id: 'movie-1', title: 'Movie 1', releaseYear: 2021, genre: 'Action', directorId: 'director-id', description: '' }

    beforeEach(() => {
        jest.clearAllMocks()
        movieRepositoryMock = {
            createMovie: jest.fn(),
            findByTitleYearAndDirector: jest.fn(),
            findAllMovies: jest.fn(),
            findMovieById: jest.fn(),
            updateMovie: jest.fn(),
            deleteMovie:jest.fn()
        }
        directorRepositoryMock = {
            findDirectorById: jest.fn()
        } as unknown as jest.Mocked<DirectorRepository>

        movieService = new MovieService(movieRepositoryMock, directorRepositoryMock)
    })

    it('should create a movie', async()=>{
        directorRepositoryMock.findDirectorById.mockResolvedValue(directorMock)
        movieRepositoryMock.createMovie.mockResolvedValue(movieMock)

        const result = await movieService.createMovie(
            movieMock.title,
            movieMock.description,
            movieMock.releaseYear,
            movieMock.genre,
            movieMock.directorId
        )

        expect(result).toEqual(movieMock)
        expect(directorRepositoryMock.findDirectorById).toHaveBeenCalledWith(directorMock.id)
        expect(movieRepositoryMock.createMovie).toHaveBeenCalledWith(
            movieMock.title,
            movieMock.description,
            movieMock.releaseYear,
            movieMock.genre,
            movieMock.directorId
        )
    })

    it('should throw BadRequestException if directorId is empty on create', async () => {
        await expect(movieService.createMovie('Transformers', 'desc', 2010, 'action', ''))
            .rejects.toThrow(BadRequestException)
    })

    it('should throw NotFoundException if director does not exist', async () => {
        directorRepositoryMock.findDirectorById.mockResolvedValue(null)

        await expect(
            movieService.createMovie('Transformers', 'desc', 2010, 'action', 'director-id')
        ).rejects.toThrow(NotFoundException)

        expect(movieRepositoryMock.createMovie).not.toHaveBeenCalled()
    })

    it('should throw ConflictException if movie with same title, releaseYear and directorId already exists', async () => {
        directorRepositoryMock.findDirectorById.mockResolvedValue(directorMock)
        movieRepositoryMock.findByTitleYearAndDirector.mockResolvedValue(movieMock)

        await expect(
            movieService.createMovie(
                movieMock.title,
                movieMock.description,
                movieMock.releaseYear,
                movieMock.genre,
                movieMock.directorId
            )).rejects.toThrow(ConflictException)
        expect(movieRepositoryMock.createMovie).not.toHaveBeenCalled()
    })
    it('should allow same title with different releaseYear or directorId', async () => {
        const differentMovie = { id: 'movie-id-2', title: 'Transformers', description: 'desc', releaseYear: 2012, genre: 'action', directorId: 'director-id-2' }
        
        directorRepositoryMock.findDirectorById.mockResolvedValue({ id: 'director-id-2', name: 'eros 2' })
        movieRepositoryMock.findByTitleYearAndDirector.mockResolvedValue(null)
        movieRepositoryMock.createMovie.mockResolvedValue(differentMovie)

        await expect(
            movieService.createMovie(differentMovie.title, differentMovie.description, differentMovie.releaseYear, differentMovie.genre, differentMovie.directorId)
        ).resolves.not.toThrow()

        expect(movieRepositoryMock.createMovie).toHaveBeenCalled()
    })

    it('should find all movies', async () => {
        const movies = [
            { id: 'movie-1', title: 'Movie 1', releaseYear: 2021, genre: 'Action', directorId: 'director-id', description: '' },
            { id: 'movie-2', title: 'Movie 2', releaseYear: 2022, genre: 'Terror', directorId: 'director-id', description: '' }
        ]

        movieRepositoryMock.findAllMovies.mockResolvedValue(movies)

        const result = await movieService.findAllMovies()
        expect(result).toEqual(movies)
    })

    it('should return empty array if no movies found', async () => {
        movieRepositoryMock.findAllMovies.mockResolvedValue([])

        const result = await movieService.findAllMovies()
        expect(result).toEqual([])
    })

    it('should find movies by title', async () => {
        const movies = [
            { id: 'movie-1', title: 'Movie 1', releaseYear: 2021, genre: 'Action', directorId: 'director-id', description: '' }
        ]

        movieRepositoryMock.findAllMovies.mockResolvedValue(movies)

        const result = await movieService.findAllMovies({ title: 'Movie 1' })
        expect(result).toEqual(movies)
    })
    it('should find movies by genre', async () => {
        const movies = [
            { id: 'movie-1', title: 'Movie 1', releaseYear: 2021, genre: 'Action', directorId: 'director-id', description: '' }
        ]

        movieRepositoryMock.findAllMovies.mockResolvedValue(movies)

        const result = await movieService.findAllMovies({ genre: 'Action' })
        expect(result).toEqual(movies)
    })
    it('should find movies by releaseYear', async () => {
        const movies = {
            id: 'movie-1', title: 'Movie 1', releaseYear: 2021, genre: 'Action', directorId: 'director-id', description: ''
        }

        movieRepositoryMock.findAllMovies.mockResolvedValue([movies])

        const result = await movieService.findAllMovies({ releaseYear: 2021 })
        expect(result).toEqual([movies])
    })
    it('should return empty array if no movies found with filters', async () => {
        movieRepositoryMock.findAllMovies.mockResolvedValue([])

        const result = await movieService.findAllMovies()
        expect(result).toEqual([])
    })

    it('should find movies by movie id', async () => {
        movieRepositoryMock.findMovieById.mockResolvedValue(movieMock)

        const result = await movieService.findMovieById(movieMock.id)
        expect(result).toEqual(movieMock)
    })
    it('should throw NotFoundException if movie does not exist by id', async () => {
        movieRepositoryMock.findMovieById.mockResolvedValue(null)

        await expect(movieService.findMovieById('123'))
            .rejects.toThrow(NotFoundException)
    })
    it('should throw BadRequestException if id movie is empty', async () => {
        movieRepositoryMock.findMovieById.mockResolvedValue(null)

        await expect(movieService.findMovieById(''))
            .rejects.toThrow(BadRequestException)
    })

    it('should update a movie', async ()=>{
        const updatedMovie = { ...movieMock, title: 'Movie 1.1' }

        directorRepositoryMock.findDirectorById.mockResolvedValue(directorMock)
        movieRepositoryMock.findMovieById.mockResolvedValue(movieMock)
        movieRepositoryMock.findByTitleYearAndDirector.mockResolvedValue(null)
        movieRepositoryMock.updateMovie.mockResolvedValue(updatedMovie)

        const result = await movieService.updateMovie(
            updatedMovie.id,
            updatedMovie.title,
            updatedMovie.description,
            updatedMovie.releaseYear,
            updatedMovie.genre,
            updatedMovie.directorId
        )
        expect(result).toEqual(updatedMovie)
    })

    it('should throw BadRequestException if id is empty on update', async () => {
        await expect(movieService.updateMovie('', 'Movie 1', '', 2021, 'Action', 'director-id'))
            .rejects.toThrow(BadRequestException)
    })

    it('should throw NotFoundException if movie does not exist on update', async () => {
        const updatedMovie = {
            id: '111', 
            title: 'Movie 1.1', 
            releaseYear: 2021, 
            genre: 'Action', 
            directorId: 'director-id', 
            description: ''
        }
        movieRepositoryMock.findMovieById.mockResolvedValue(null)
        await expect(movieService.updateMovie(
            updatedMovie.id,
            updatedMovie.title,
            updatedMovie.description,
            updatedMovie.releaseYear,
            updatedMovie.genre,
            updatedMovie.directorId
        )).rejects.toThrow(NotFoundException)
    })

    it('should throw NotFoundException if director does not exist on update', async () => {
        directorRepositoryMock.findDirectorById.mockResolvedValue(null)
        movieRepositoryMock.findMovieById.mockResolvedValue(movieMock)

        await expect(movieService.updateMovie(movieMock.id, movieMock.title, movieMock.description, movieMock.releaseYear, movieMock.genre, 'invalid-director-id')
        ).rejects.toThrow(NotFoundException)
    })

    it('should throw ConflictException if movie with same title, releaseYear and directorId already exists on update', async () => {
        const conflictingMovie = { ...movieMock, id: 'movie-2' }

        directorRepositoryMock.findDirectorById.mockResolvedValue(directorMock)
        movieRepositoryMock.findMovieById.mockResolvedValue(movieMock)
        movieRepositoryMock.findByTitleYearAndDirector.mockResolvedValue(conflictingMovie)

        await expect(movieService.updateMovie(movieMock.id, movieMock.title, movieMock.description, movieMock.releaseYear, movieMock.genre, movieMock.directorId)
        ).rejects.toThrow(ConflictException)
    })

    it('should delete a movie', async () =>{
        movieRepositoryMock.findMovieById.mockResolvedValue(movieMock)
        movieRepositoryMock.deleteMovie.mockResolvedValue(undefined)

        await movieService.deleteMovie(movieMock.id)
        expect(movieRepositoryMock.deleteMovie).toHaveBeenCalledWith(movieMock.id)
    })

    it('should throw NotFoundException if movie does not exist on delete', async ()=>{
        movieRepositoryMock.findMovieById.mockResolvedValue(null)

        await expect(movieService.deleteMovie('123'))
            .rejects.toThrow(NotFoundException)
    })

    it('should throw BadRequestException if id is empty on delete', async () => {
        movieRepositoryMock.findMovieById.mockResolvedValue(null)

        await expect(movieService.deleteMovie(''))
            .rejects.toThrow(BadRequestException)
    })
})
