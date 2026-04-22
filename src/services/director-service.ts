import {ConflictException, BadRequestException, NotFoundException} from '../middlewares/http-exception.js'
import type {DirectorRepository} from '../repositories/director-repository.js'

export default class DirectorService {
    constructor(private directorRepository:DirectorRepository){}
    
    async createDirector(name:string) {
        if(!name.trim() || !name){
            throw new BadRequestException('Name is required')
        }
        const exists = await this.directorRepository.findByName(name)
        if(exists){
            throw new ConflictException('Director already exists')
        }

        return this.directorRepository.createDirector(name)
    }
    }
}