import type { Request, Response, NextFunction } from 'express';

export function validateId(req: Request, res: Response, next: NextFunction): void {
    const id = req.params.id as string;
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!id || !uuidRegex.test(id)) {
        res.status(400).json({ message: 'Invalid ID format' });
        return;
    }
    next();
}
export function validateCreateDirector(req: Request, res: Response, next: NextFunction):void{
    const { name } = req.body;
    if (!name) {
        res.status(400).json({ message: 'Name is required' });
        return
    } 
    if(name.length < 3 || name.length > 50){
        res.status(400).json({ message: 'Name must be between 3 and 50 characters' });
        return;
    }
    next();
}

export function validateCreateMovie(req: Request, res: Response, next: NextFunction):void{
    const { title, releaseYear, genre, description, directorId } = req.body;
    const releaseYearNumber = Number(releaseYear)
    if (!title) {
        res.status(400).json({ message: 'Title is required' });
        return;
    }
    if (releaseYear === undefined || releaseYear === null || releaseYear === '') {
        res.status(400).json({ message: 'Release year is required' })
        return
    }
    if (!genre) {
        res.status(400).json({ message: 'Genre is required' });
        return;
    }
    if (!directorId) {
        res.status(400).json({ message: 'Director ID is required' });
        return;
    }
    if(description && description.length > 255){
        res.status(400).json({ message: 'Description must be less than 255 characters' });
        return;
    }
    if(isNaN(releaseYearNumber)){
        res.status(400).json({ message: 'Release year must be a valid number' });
        return;
    }
    if(releaseYearNumber < 1888 || releaseYearNumber > new Date().getFullYear()){
        res.status(400).json({ message: 'Release year must be between 1888 and the current year' });
        return;
    }
    next();
}