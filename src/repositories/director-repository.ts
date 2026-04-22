import type {Director} from '../generated/prisma/index.js'

export interface DirectorRepository {
  createDirector(name:string): Promise<Director>
  findByName(name:string): Promise<Director | null>
  findAllDirectors(): Promise<Director[]>
  findDirectorById(id:string): Promise<Director | null>
}