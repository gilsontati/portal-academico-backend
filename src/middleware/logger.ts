
import { Request, Response, NextFunction } from 'express';

const logger = (req: Request, res: Response, next: NextFunction) => {
    const date = new Date().toLocaleString('pt-AO');

    console.log(`[${date}] ${req.method} ${req.originalUrl}`);

    next();
};

export default logger;
