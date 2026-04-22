import {ConflictException, BadRequestException} from '../middlewares/http-exception.js'
import type {DirectorRepository} from '../repositories/director-repository.js'

export default class DirectorService {
    constructor(private directorRepository:DirectorRepository){}
    
    async create(name:string) {
        if(!name.trim()){
            throw new BadRequestException('Name is required')
        }
        const exists = await this.directorRepository.findByName(name)
        if(exists){
            throw new ConflictException('Director already exists')
        }

        return this.directorRepository.create(name)
    }
}