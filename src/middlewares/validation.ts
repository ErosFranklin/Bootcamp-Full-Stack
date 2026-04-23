import type { Request, Response, NextFunction } from 'express';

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

