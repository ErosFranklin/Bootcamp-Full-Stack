import type { PrismaClient } from '../generated/prisma/index.js'
import type { DirectorRepository } from './director-repository.js'

export default class PrismaDirectorRepository implements DirectorRepository {
    constructor(private prisma: PrismaClient) {}

    async createDirector(name: string) {
        return this.prisma.director.create({ data: { name } })
    }

    async findByName(name: string) {
        return this.prisma.director.findUnique({ where: { name } })
    }

    async findAllDirectors() {
        return this.prisma.director.findMany()
    }

    async findDirectorById(id: string) {
        return this.prisma.director.findUnique({ where: { id } })
    }

    async updateDirector(id: string, name: string) {
        return this.prisma.director.update({ where: { id }, data: { name } })
    }

    async findMoviesByDirectorId(id: string) {
        return this.prisma.movie.findMany({ where: { directorId: id } })
    }

    async deleteDirector(id: string) {
        await this.prisma.director.delete({ where: { id } })
    }
}
