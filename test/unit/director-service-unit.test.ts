import {
    BadRequestException,
    ConflictException,
    NotFoundException
} from '../../src/middlewares/http-exception.js'

import DirectorService from '../../src/services/director-service.js'
import type { DirectorRepository } from '../../src/repositories/director-repository.js'
import { jest } from '@jest/globals'

describe('DirectorService',() => {
    let directorService: DirectorService
    let directorRepositoryMock: jest.Mocked<DirectorRepository>

    beforeEach(() => {
        jest.clearAllMocks()
        directorRepositoryMock = {
            createDirector: jest.fn(),
            findByName: jest.fn(),
            findAllDirectors: jest.fn(), 
            findDirectorById: jest.fn(),
            updateDirector: jest.fn(),
            findMoviesByDirectorId: jest.fn(),
            deleteDirector: jest.fn()
        }
        directorService = new DirectorService(directorRepositoryMock)
    
    })

    it('should create a director', async()=>{
        const directorMock = {
            id: 'eros-id',
            name: 'Eros'
        }
        directorRepositoryMock.findByName.mockResolvedValue(null)
        directorRepositoryMock.createDirector.mockResolvedValue(directorMock)
        const result = await directorService.createDirector(directorMock.name)

        expect(result).toEqual(directorMock)
        expect(directorRepositoryMock.createDirector).toHaveBeenCalledWith(directorMock.name)
    })

    it('should throw BadRequestException if name is empty', async()=>{
        await expect(directorService.createDirector('')).rejects.toThrow(BadRequestException)
    })

    it('should throw ConflictException if director already exists', async()=>{
        const existingDirector = {
            id: 'eros-id',
            name: 'Eros'
        }
        directorRepositoryMock.findByName.mockResolvedValue(existingDirector)

        await expect(directorService.createDirector(existingDirector.name))
            .rejects.toThrow(ConflictException)

        expect(directorRepositoryMock.findByName).toHaveBeenCalledWith(existingDirector.name)
    })

    it('should find all directors', async () =>{
        const directorsMock = [
            {id: 'eros-id', name: 'Eros'},
            {id: 'ares-id', name: 'Ares'}
        ]
        directorRepositoryMock.findAllDirectors.mockResolvedValue(directorsMock)
        const result = await directorService.findAllDirectors()
        expect(result).toEqual(directorsMock)
    })

    it('should return empty array if no directors found', async () => {
        directorRepositoryMock.findAllDirectors.mockResolvedValue([])

        const result = await directorService.findAllDirectors()

        expect(result).toEqual([])
    })

    it('should find director for id existing', async () =>{
        const existingDirector = {
            id: 'eros-id',
            name: 'Eros'
        }
        directorRepositoryMock.findDirectorById.mockResolvedValue(existingDirector)
        const result = await directorService.findDirectorById(existingDirector.id)
        expect(result).toEqual(existingDirector)
    })

    it('should throw NotFoundException if director does not exist', async () => {
        directorRepositoryMock.findDirectorById.mockResolvedValue(null)

        await expect(directorService.findDirectorById('123'))
            .rejects.toThrow(NotFoundException)
    })
    it('should throw BadRequestException if id is empty', async () => {
        directorRepositoryMock.findDirectorById.mockResolvedValue(null)
        await expect(directorService.findDirectorById(''))
            .rejects.toThrow(BadRequestException)
    })

    it('should update a director', async () => {
        const existingDirector = {
            id: 'eros-id',
            name: 'Eros'
        }
        const updatedDirector = {
            id: 'eros-id',
            name: 'Eros Franklin'
        }

        directorRepositoryMock.findDirectorById.mockResolvedValue(existingDirector)
        directorRepositoryMock.findByName.mockResolvedValue(null)
        directorRepositoryMock.updateDirector.mockResolvedValue(updatedDirector)

        const result = await directorService.updateDirector(updatedDirector.id, updatedDirector.name)

        expect(result).toEqual(updatedDirector)
    })
    
    it('should throw BadRequestException if id is empty on update', async () => {
        await expect(directorService.updateDirector('', 'Eros Franklin'))
            .rejects.toThrow(BadRequestException)
    })

    it('should throw BadRequestException if name is empty on update', async () => {
        await expect(directorService.updateDirector('eros-id', ''))
            .rejects.toThrow(BadRequestException)
    })

    it('should throw NotFoundException if director does not exist on update', async () => {
        directorRepositoryMock.findDirectorById.mockResolvedValue(null)

        await expect(directorService.updateDirector('123', 'Eros Franklin'))
            .rejects.toThrow(NotFoundException)
    })

    it('should throw ConflictException if another director with same name exists on update', async () => {
        const existingDirector = {
            id: 'ares-id',
            name: 'Ares'
        }
        const anotherDirector = {
            id: 'eros-id',
            name: 'Eros Franklin'
        }
        directorRepositoryMock.findDirectorById.mockResolvedValue(anotherDirector)
        directorRepositoryMock.findByName.mockResolvedValue(existingDirector)
        await expect(directorService.updateDirector(anotherDirector.id, existingDirector.name))
            .rejects.toThrow(ConflictException)
    })

    it('should delete a director', async () => {
        const existingDirector = {
            id: 'eros-id',
            name: 'Eros'
        }

        directorRepositoryMock.findDirectorById.mockResolvedValue(existingDirector)
        directorRepositoryMock.findMoviesByDirectorId.mockResolvedValue([])
        directorRepositoryMock.deleteDirector.mockResolvedValue(undefined)

        const result = await directorService.deleteDirector(existingDirector.id)

        expect(directorRepositoryMock.deleteDirector)
            .toHaveBeenCalledWith(existingDirector.id)

        expect(result).toBeUndefined()
    })

    it('should throw ConflictException if director has movies on delete', async () => {
        const existingDirector = {
            id: 'eros-id',
            name: 'Eros'
        }
        const movies = [
            { id: 'movie-1', title: 'Movie 1', releaseYear: 2021, genre: 'Action', directorId: 'eros-id', description: '' }
        ]

        directorRepositoryMock.findDirectorById.mockResolvedValue(existingDirector)
        directorRepositoryMock.findMoviesByDirectorId.mockResolvedValue(movies)

        await expect(directorService.deleteDirector(existingDirector.id))
            .rejects.toThrow(ConflictException)
    })

    it('should throw NotFoundException if director does not exist on delete', async () => {
        directorRepositoryMock.findDirectorById.mockResolvedValue(null)
        await expect(directorService.deleteDirector('123'))
            .rejects.toThrow(NotFoundException)
    })

    it('should throw BadRequestException if id is empty on delete', async () => {
        directorRepositoryMock.findDirectorById.mockResolvedValue(null)
        await expect(directorService.deleteDirector(''))
            .rejects.toThrow(BadRequestException)
    })

     it('should find movies by director id', async () =>{
        const movies = [
            { id: 'movie-1', title: 'Movie 1', releaseYear: 2021, genre: 'Action', directorId: 'eros-id', description: '' },
            { id: 'movie-2', title: 'Movie 2', releaseYear: 2022, genre: 'Drama', directorId: 'eros-id', description: '' }
        ]
        directorRepositoryMock.findDirectorById.mockResolvedValue({ 
            id: 'eros-id', 
            name: 'Eros' 
        })
        directorRepositoryMock.findMoviesByDirectorId.mockResolvedValue(movies)

        const result = await directorService.getDirectorMovies('eros-id')
        expect(result).toEqual(movies)
        expect(directorRepositoryMock.findMoviesByDirectorId).toHaveBeenCalledWith('eros-id')
    })

    it('should throw BadRequestException if id is empty when getting director movies', async () => {
        directorRepositoryMock.findDirectorById.mockResolvedValue(null)
        await expect(directorService.getDirectorMovies(''))
            .rejects.toThrow(BadRequestException)
    })

    it('should throw NotFoundException if director does not exist when getting director movies', async () => {
        directorRepositoryMock.findDirectorById.mockResolvedValue(null)
        await expect(directorService.getDirectorMovies('123'))
            .rejects.toThrow(NotFoundException)
    })

    it('should return empty array if no movies found for director', async () => {
        directorRepositoryMock.findDirectorById.mockResolvedValue({
            id: 'eros-id',
            name: 'Eros'
        })
        directorRepositoryMock.findMoviesByDirectorId.mockResolvedValue([])

        const result = await directorService.getDirectorMovies('eros-id')

        expect(result).toEqual([])
    })
})