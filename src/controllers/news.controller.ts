import { Request, Response } from 'express';
import * as service from '../services/news.service.js';

// Criar notícia

export const create = async (req: Request, res: Response) => {
    try {
        const news = await service.createNews({
            ...req.body,
            image: req.file
                ? `/uploads/news/${req.file.filename}`
                : undefined
        });

        return res.status(201).json(news);

    } catch (error) {
        console.error('Erro ao criar notícia:', error);

        return res.status(500).json({
            message: 'Erro ao criar notícia'
        });
    }
};


// Listar notícias
export const getAll = async (req: Request, res: Response) => {
    try {
        const news = await service.getNews();

        res.status(200).json(news);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar notícias' });
    }
};

// Buscar notícia por ID
export const getById = async (req: Request, res: Response) => {
    try {
        const news = await service.getNewsById(String(req.params.id));

        if (!news) {
            return res.status(404).json({
                message: 'Notícia não encontrada'
            });
        }

        res.status(200).json(news);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar notícia' });
    }
};

// Actualizar notícia
export const update = async (req: Request, res: Response) => {
    try {
        const news = await service.updateNews(
            String(req.params.id),
            {
                ...req.body,
                ...(req.file && {
                    image: `/uploads/news/${req.file.filename}`
                })
            }
        );

        if (!news) {
            return res.status(404).json({
                message: 'Notícia não encontrada'
            });
        }

        return res.status(200).json(news);

    } catch (error) {
        console.error('Erro ao actualizar notícia:', error);

        return res.status(500).json({
            message: 'Erro ao actualizar notícia'
        });
    }
};

// Eliminar notícia
export const remove = async (req: Request, res: Response) => {
    try {
        const news = await service.deleteNews(String(req.params.id));

        if (!news) {
            return res.status(404).json({
                message: 'Notícia não encontrada'
            });
        }

        res.status(200).json({
            message: 'Notícia eliminada com sucesso'
        });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao eliminar notícia' });
    }
};