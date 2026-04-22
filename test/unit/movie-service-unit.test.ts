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
        const movieMock = {
            id: 'movie-id',
            title: 'Transformers',
            description: 'Transformers description',
            releaseYear: 2010,
            genre: 'action',
            directorId: 'director-id'
        }
        directorRepositoryMock.findDirectorById.mockResolvedValue({
            id: 'director-id',
            name: 'eros'
        })

        movieRepositoryMock.createMovie.mockResolvedValue(movieMock)

        const result = await movieService.createMovie(
            movieMock.title,
            movieMock.description,
            movieMock.releaseYear,
            movieMock.genre,
            movieMock.directorId
        )

        expect(result).toEqual(movieMock)
        expect(directorRepositoryMock.findDirectorById)
            .toHaveBeenCalledWith('director-id')
        expect(movieRepositoryMock.createMovie).toHaveBeenCalledWith(
            movieMock.title,
            movieMock.description,
            movieMock.releaseYear,
            movieMock.genre,
            movieMock.directorId
        )
    })

    it('should throw NotFoundException if director does not exist', async () => {
        directorRepositoryMock.findDirectorById.mockResolvedValue(null)

        await expect(
            movieService.createMovie('Transformers', 'desc', 2010, 'action', 'director-id')
        ).rejects.toThrow(NotFoundException)

        expect(movieRepositoryMock.createMovie).not.toHaveBeenCalled()
    })

    it('should throw ConflictException if movie with same title, releaseYear and directorId already exists', async () => {
        const existingDirector = {
            id: 'director-id', 
            name: 'eros' 
        }
        const existingMovie = {
            id: 'movie-id',
            title: 'Transformers',
            description: 'transformers description',
            releaseYear: 2010,
            genre: 'action',
            directorId: 'director-id'
        }
        directorRepositoryMock.findDirectorById.mockResolvedValue(existingDirector)
        movieRepositoryMock.findByTitleYearAndDirector.mockResolvedValue(existingMovie)

        await expect(
            movieService.createMovie(
                existingMovie.title,
                existingMovie.description,
                existingMovie.releaseYear,
                existingMovie.genre,
                existingMovie.directorId
            )).rejects.toThrow(ConflictException)
        expect(movieRepositoryMock.createMovie).not.toHaveBeenCalled()
    })
    it('should allow same title with different releaseYear or directorId', async () => {
        const existingDirector = {
            id: 'director-id-2', 
            name: 'eros 2'
        }
        const existingMovie = {
            id: 'movie-id-2',
            title: 'Transformers',
            description: 'desc',
            releaseYear: 2012,
            genre: 'action',
            directorId: 'director-id-2'
        }
        directorRepositoryMock.findDirectorById.mockResolvedValue(existingDirector)
        movieRepositoryMock.findByTitleYearAndDirector.mockResolvedValue(null)
        movieRepositoryMock.createMovie.mockResolvedValue(existingMovie)

        await expect(
            movieService.createMovie(
                existingMovie.title,
                existingMovie.description,
                existingMovie.releaseYear,
                existingMovie.genre,
                existingMovie.directorId
            )
        ).resolves.not.toThrow()

        expect(movieRepositoryMock.createMovie).toHaveBeenCalled()
    })

