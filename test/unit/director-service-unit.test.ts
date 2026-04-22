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
        const result = await directorService.createDirector('Eros')

        expect(result).toEqual(directorMock)
        expect(directorRepositoryMock.createDirector).toHaveBeenCalledWith('Eros')
    })

    it('should throw BadRequestException if name is empty', async()=>{
        await expect(directorService.createDirector('')).rejects.toThrow(BadRequestException)
    })
})