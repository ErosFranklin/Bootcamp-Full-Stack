import type {Director} from '../generated/prisma/index.js'

export interface DirectorRepository {
  create(name:string): Promise<Director>
  findByName(name:string): Promise<Director | null>
}