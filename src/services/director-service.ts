import {ConflictException, BadRequestException, NotFoundException} from '../middlewares/http-exception.js'
import type {DirectorRepository} from '../repositories/director-repository.js'
import logger from '../logger/logger.js'

export default class DirectorService {
    constructor(private directorRepository:DirectorRepository){}
    
    async createDirector(name:string) {
        logger.info(`Creating director: ${name}`)
        if(!name.trim() || !name){
            throw new BadRequestException('Name is required')
        }
        const exists = await this.directorRepository.findByName(name)
        if(exists){
            logger.warn(`Director with name ${name} already exists`)
            throw new ConflictException('Director already exists')
        }
        logger.info(`Director ${name} created successfully`)
        return this.directorRepository.createDirector(name)
    }

    async findAllDirectors(){
        logger.info('Retrieving all directors')
        return this.directorRepository.findAllDirectors()
    }

    async findDirectorById(id:string){
        logger.info(`Finding director by id: ${id}`)
        if(!id.trim() || !id){
            throw new BadRequestException('ID is required')
        }
        const director = await this.directorRepository.findDirectorById(id)
        if(!director){
            logger.warn(`Director with id ${id} not found`)
            throw new NotFoundException('Director not found')
        }
        logger.info(`Director with id ${id} found: ${director.name}`)
        return director
    }

    async updateDirector(id: string, name: string) {
        logger.info(`Updating director ${name}`)
        if (!id || !id.trim()) {
            throw new BadRequestException('ID is required')
        }

        if (!name || !name.trim()) {
            throw new BadRequestException('Name is required')
        }

        const director = await this.directorRepository.findDirectorById(id)

        if (!director) {
            logger.warn(`Director with id ${id} not found`)
            throw new NotFoundException('Director not found')
        }

        const exists = await this.directorRepository.findByName(name)

        if (exists && exists.id !== id) {
            logger.warn(`Director with name ${name} already exists`)
            throw new ConflictException('Director already exists')
        }

        logger.info(`Director updated successfully: ${name}`)
        return this.directorRepository.updateDirector(id, name)
    }

    async deleteDirector(id:string){
        logger.info(`Deleting director with id: ${id}`)
        if(!id.trim() || !id){
            throw new BadRequestException('ID is required') 
        }
        const director = await this.directorRepository.findDirectorById(id)
        if(!director){
            logger.warn(`Director with id ${id} not found`)
            throw new NotFoundException('Director not found')
        }
        const movies = await this.directorRepository.findMoviesByDirectorId(id)
        if(movies.length > 0){
            logger.warn(`Cannot delete director with id ${id} because they have associated movies`)
            throw new ConflictException('Cannot delete director with movies')
        }
        logger.info(`Director with id ${id} deleted successfully`)
        return this.directorRepository.deleteDirector(id)
    }

     async getDirectorMovies(id:string){
        logger.info(`Getting movies for director with id: ${id}`)
        if(!id.trim() || !id){
            throw new BadRequestException('ID is required')
        }
        const director = await this.directorRepository.findDirectorById(id)
        if(!director){
            logger.warn(`Director with id ${id} not found`)
            throw new NotFoundException('Director not found')
        }
        logger.info(`Movies for director with id ${id} retrieved successfully`)
        return this.directorRepository.findMoviesByDirectorId(id)
    }
}