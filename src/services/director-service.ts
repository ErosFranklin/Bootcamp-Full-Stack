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

    async findAllDirectors(){
        if(!this.directorRepository.findAllDirectors){
            throw new NotFoundException('No directors found')
        }
        return this.directorRepository.findAllDirectors()
    }

    async findDirectorById(id:string){
        if(!id.trim() || !id){
            throw new BadRequestException('ID is required')
        }
        const director = await this.directorRepository.findDirectorById(id)
        if(!director){
            throw new NotFoundException('Director not found')
        }
        return director
    }
    }
}