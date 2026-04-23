export interface CreateMovieDto {
    title: string
    description?: string
    releaseYear: number
    genre: string
    directorId: string
}
export interface UpdateMovieDto {
    title: string
    description?: string
    releaseYear: number
    genre: string
    directorId: string
}
export interface MovieFiltersDto {
    title?: string
    genre?: string
    releaseYear?: number
}
