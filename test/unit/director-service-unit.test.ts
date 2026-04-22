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
            create: jest.fn(),
            findByName: jest.fn(),
        }
        directorService = new DirectorService(directorRepositoryMock)
    
    })

    it('should create a director', async()=>{
        const directorMock = {
            id: 'mock-id',
            name: 'Mock Name Director'
        }
        directorRepositoryMock.findByName.mockResolvedValue(null)
        directorRepositoryMock.create.mockResolvedValue(directorMock)
        const result = await directorService.create('Mock Name Director')

        expect(result).toEqual(directorMock)
        expect(directorRepositoryMock.create).toHaveBeenCalledWith('Mock Name Director')
    })

    it('should throw BadRequestException if name is empty', async()=>{
        await expect(directorService.create('')).rejects.toThrow(BadRequestException)
    })
})