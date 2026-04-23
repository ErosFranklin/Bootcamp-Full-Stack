import type { PrismaClient } from '../generated/prisma/index.js'
import type { MovieRepository } from './movie-repository.js'

export default class PrismaMovieRepository implements MovieRepository {
    constructor(private prisma: PrismaClient) {}

    async createMovie(title: string, description: string, releaseYear: number, genre: string, directorId: string) {
        return this.prisma.movie.create({ data: { title, description, releaseYear, genre, directorId } })
    }

    async findByTitleYearAndDirector(title: string, releaseYear: number, directorId: string) {
        return this.prisma.movie.findFirst({ where: { title, releaseYear, directorId } })
    }

    async findAllMovies(filters?: { title?: string; genre?: string; releaseYear?: number }) {
        return this.prisma.movie.findMany({
            where: {
                ...(filters?.title && { title: { contains: filters.title, mode: 'insensitive' } }),
                ...(filters?.genre && { genre: { contains: filters.genre, mode: 'insensitive' } }),
                ...(filters?.releaseYear && { releaseYear: filters.releaseYear })
            }
        })
    }

    async findMovieById(id: string) {
        return this.prisma.movie.findUnique({ where: { id } })
    }

    async updateMovie(id: string, title: string, description: string, releaseYear: number, genre: string, directorId: string) {
        return this.prisma.movie.update({ where: { id }, data: { title, description, releaseYear, genre, directorId } })
    }

    async deleteMovie(id: string) {
        await this.prisma.movie.delete({ where: { id } })
    }
}
