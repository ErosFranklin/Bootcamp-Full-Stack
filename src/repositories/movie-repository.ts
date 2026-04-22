import type { Movie } from '../generated/prisma/index.js'

export interface MovieRepository {
   createMovie(title:string, description:string, releaseYear:number, genre:string, directorId:string): Promise<Movie>
   findByTitleYearAndDirector(title:string, releaseYear:number, directorId:string): Promise<Movie | null>
   findAllMovies(filters?: { title?: string; genre?: string; releaseYear?: number }): Promise<Movie[]>
   findMovieById(id:string): Promise<Movie | null>
   updateMovie(id:string, title:string, description:string, releaseYear:number, genre:string, directorId:string): Promise<Movie>
   deleteMovie(id:string): Promise<void>    
}

