import {Router} from 'express';
import DirectorController from '../controllers/director-controller.js';
import { validateCreateDirector, validateId } from '../middlewares/validation.js';
import prisma from '../database/prisma.js';
import PrismaDirectorRepository from '../repositories/prisma-director-repository.js';
import DirectorService from '../services/director-service.js';

const directorRouter = Router()
const directorRepository = new PrismaDirectorRepository(prisma)
const directorService = new DirectorService(directorRepository)
const directorController = new DirectorController(directorService)

directorRouter.post('/', validateCreateDirector, (req, res, next) => directorController.createDirector(req, res, next))
directorRouter.get('/', (req, res, next) => directorController.findAllDirectors(req, res, next))
directorRouter.get('/:id', validateId, (req, res, next) => directorController.findDirectorById(req, res, next))
directorRouter.put('/:id', validateId, validateCreateDirector, (req, res, next) => directorController.updateDirector(req, res, next))
directorRouter.delete('/:id', validateId, (req, res, next) => directorController.deleteDirector(req, res, next))
directorRouter.get('/:id/movies', validateId, (req, res, next) => directorController.getDirectorMovies(req, res, next))

export default directorRouter
