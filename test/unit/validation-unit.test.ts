import { validateCreateDirector, validateCreateMovie, validateId } from '../../src/middlewares/validation.js'
import { jest } from '@jest/globals'

describe('Validation Middleware', () => {
    let req: { body: Record<string, unknown>, params: Record<string, string> }
    let res: { status: jest.Mock, json: jest.Mock }
    let next: jest.Mock

    beforeEach(() => {
        jest.clearAllMocks()
        req = { body: {}, params: {} }
        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        }
        next = jest.fn()
    })

    describe('validateId', () => {
        it('should call next if id is valid UUID', () => {
            req.params.id = '7d6a4e73-1cc4-4fc6-9593-cc3c62beece8'

            validateId(req as any, res as any, next)
            expect(next).toHaveBeenCalled()
        })

        it('sshould return 400 if id is invalid UUID', () => {
            req.params.id = 'invalid-id'

            validateId(req as any, res as any, next)

            expect(res.status).toHaveBeenCalledWith(400)
            expect(next).not.toHaveBeenCalled()
        })
    })

    describe('validateCreateDirector', () => {
        it('should call next if name is valid', () => {
            req.body = { name: 'Eros' }

            validateCreateDirector(req as any, res as any, next)
            expect(next).toHaveBeenCalled()
        })

        it('should return 400 if name is missing', () => {
            req.body = {}
            validateCreateDirector(req as any, res as any, next)
            expect(res.status).toHaveBeenCalledWith(400)
            expect(next).not.toHaveBeenCalled()
        })

        it('should return 400 if name is less than 3 characters', () => {

            req.body = { name: 'Er' }
            validateCreateDirector(req as any, res as any, next)
            expect(res.status).toHaveBeenCalledWith(400)
            expect(next).not.toHaveBeenCalled()
        })

        it('should return 400 if name is more than 50 characters', () => {

            req.body = { name: 'Er'.repeat(51) }
            validateCreateDirector(req as any, res as any, next)
            expect(res.status).toHaveBeenCalledWith(400)
            expect(next).not.toHaveBeenCalled()
        })
    })

    describe('validateCreateMovie', () => {
        it('should call next if all fields are valid', () => {

            req.body = { title: 'Transformers', releaseYear: 2010, genre: 'Action', directorId: 'director-id' }

            validateCreateMovie(req as any, res as any, next)
            expect(next).toHaveBeenCalled()
        })

        it('should return 400 if title is missing', () => {

            req.body = { releaseYear: 2010, genre: 'Action', directorId: 'director-id' }

            validateCreateMovie(req as any, res as any, next)
            expect(res.status).toHaveBeenCalledWith(400)
            expect(next).not.toHaveBeenCalled()
        })

        it('should return 400 if releaseYear is missing', () => {

            req.body = { title: 'Transformers', genre: 'Action', directorId: 'director-id' }
            validateCreateMovie(req as any, res as any, next)
            expect(res.status).toHaveBeenCalledWith(400)
            expect(next).not.toHaveBeenCalled()
        })

        it('should return 400 if genre is missing', () => {
            req.body = { title: 'Transformers', releaseYear: 2010, directorId: 'director-id' }
            validateCreateMovie(req as any, res as any, next)
            expect(res.status).toHaveBeenCalledWith(400)
            expect(next).not.toHaveBeenCalled()
        })

        it('should return 400 if directorId is missing', () => {
            req.body = { title: 'Transformers', releaseYear: 2010, genre: 'Action' }
            validateCreateMovie(req as any, res as any, next)
            expect(res.status).toHaveBeenCalledWith(400)
            expect(next).not.toHaveBeenCalled()
        })

        it('should return 400 if description is more than 255 characters', () => {
            req.body = { title: 'Transformers', releaseYear: 2010, genre: 'Action', directorId: 'director-id', description: 'E'.repeat(256) }
            validateCreateMovie(req as any, res as any, next)
            expect(res.status).toHaveBeenCalledWith(400)
            expect(next).not.toHaveBeenCalled()
        })

        it('should return 400 if releaseYear is not a number', () => {
            req.body = { title: 'Transformers', releaseYear: 'abc', genre: 'Action', directorId: 'director-id' }
            validateCreateMovie(req as any, res as any, next)
            expect(res.status).toHaveBeenCalledWith(400)
            expect(next).not.toHaveBeenCalled()
        })

        it('should return 400 if releaseYear is before 1888', () => {
            req.body = { title: 'Transformers', releaseYear: 1887, genre: 'Action', directorId: 'director-id' }
            validateCreateMovie(req as any, res as any, next)
            expect(res.status).toHaveBeenCalledWith(400)
            expect(next).not.toHaveBeenCalled()
        })

        it('should return 400 if releaseYear is greater than current year', () => {
            req.body = { title: 'Transformers', releaseYear: new Date().getFullYear() + 1, genre: 'Action', directorId: 'director-id' }
            validateCreateMovie(req as any, res as any, next)
            expect(res.status).toHaveBeenCalledWith(400)
            expect(next).not.toHaveBeenCalled()
        })

        it('should call next if description is empty', () => {
            req.body = { title: 'Transformers', releaseYear: 2010, genre: 'Action', directorId: 'director-id', description: '' }
            validateCreateMovie(req as any, res as any, next)
            expect(next).toHaveBeenCalled()
        })
    })
})
