import {Router} from 'express';
import MovieController from '../controllers/movie-controller.js';
import { validateCreateMovie, validateId } from '../middlewares/validation.js';
import prisma from '../database/prisma.js';
import PrismaMovieRepository from '../repositories/prisma-movie-repository.js';
import PrismaDirectorRepository from '../repositories/prisma-director-repository.js';
import MovieService from '../services/movie-service.js';

const movieRouter = Router()
const movieRepository = new PrismaMovieRepository(prisma)
const directorRepository = new PrismaDirectorRepository(prisma)
const movieService = new MovieService(movieRepository, directorRepository)
const movieController = new MovieController(movieService)

movieRouter.post('/', validateCreateMovie, (req, res, next) => movieController.createMovie(req, res, next))
movieRouter.get('/', (req, res, next) => movieController.findAllMovies(req, res, next))
movieRouter.get('/:id', validateId, (req, res, next) => movieController.findMovieById(req, res, next))
movieRouter.put('/:id', validateId, validateCreateMovie, (req, res, next) => movieController.updateMovie(req, res, next))
movieRouter.delete('/:id', validateId, (req, res, next) => movieController.deleteMovie(req, res, next))

export default movieRouter
