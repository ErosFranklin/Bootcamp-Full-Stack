import type { Request, Response, NextFunction } from 'express';
import logger from '../logger/logger.js';

export function validateId(req: Request, res: Response, next: NextFunction): void {
    const id = req.params.id as string;
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!id || !uuidRegex.test(id)) {
        logger.warn(`Invalid ID format: ${id}`)
        res.status(400).json({ message: 'Invalid ID format' });
        return;
    }
    next();
}
export function validateCreateDirector(req: Request, res: Response, next: NextFunction):void{
    const { name } = req.body;
    if (!name) {
        logger.warn('Validation failed: Name is required')
        res.status(400).json({ message: 'Name is required' });
        return
    } 
    if(name.length < 3 || name.length > 50){
        logger.warn(`Validation failed: Name must be between 3 and 50 characters, received: ${name}`)
        res.status(400).json({ message: 'Name must be between 3 and 50 characters' });
        return;
    }
    next();
}

export function validateCreateMovie(req: Request, res: Response, next: NextFunction):void{
    const { title, releaseYear, genre, description, directorId } = req.body;
    const releaseYearNumber = Number(releaseYear)
    if (!title) {
        logger.warn('Validation failed: Title is required')
        res.status(400).json({ message: 'Title is required' });
        return;
    }
    if (releaseYear === undefined || releaseYear === null || releaseYear === '') {
        logger.warn('Validation failed: Release year is required')
        res.status(400).json({ message: 'Release year is required' })
        return
    }
    if (!genre) {
        logger.warn('Validation failed: Genre is required')
        res.status(400).json({ message: 'Genre is required' });
        return;
    }
    if (!directorId) {
        logger.warn('Validation failed: Director ID is required')
        res.status(400).json({ message: 'Director ID is required' });
        return;
    }
    if(description && description.length > 255){
        logger.warn(`Validation failed: Description must be less than 255 characters, received length: ${description.length}`)
        res.status(400).json({ message: 'Description must be less than 255 characters' });
        return;
    }
    if(isNaN(releaseYearNumber)){
        logger.warn(`Validation failed: Release year must be a valid number, received: ${releaseYear}`)
        res.status(400).json({ message: 'Release year must be a valid number' });
        return;
    }
    if(releaseYearNumber < 1888 || releaseYearNumber > new Date().getFullYear()){
        logger.warn(`Validation failed: Release year out of range, received: ${releaseYearNumber}`)
        res.status(400).json({ message: 'Release year must be between 1888 and the current year' });
        return;
    }
    next();
}