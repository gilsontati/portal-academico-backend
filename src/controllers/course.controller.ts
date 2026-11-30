import { Request, Response } from 'express';
import * as service from '../services/course.service.js';

// Criar curso
export const create = async (req: Request, res: Response) => {
    try {
        const course = await service.createCourse({
            ...req.body,
            image: req.file
                ? `/uploads/courses/${req.file.filename}`
                : undefined
        });

        return res.status(201).json(course);

    } catch (error) {
        console.error('Erro ao criar curso:', error);
        return res.status(500).json({ message: 'Erro ao criar curso' });
    }
};

// Listar cursos
export const getAll = async (req: Request, res: Response) => {
    try {
        const courses = await service.getCourses();

        const BASE_URL = 'http://localhost:3000';

        const coursesWithImage = courses.map(course => {
            const data = course.toObject();

            return {
                ...data,
                image: data.image
                    ? data.image.startsWith('http')
                        ? data.image
                        : `${BASE_URL}${data.image.startsWith('/') ? '' : '/'}${data.image}`
                    : null
            };
        });

        return res.status(200).json(coursesWithImage);

    } catch (error) {
        console.error('Erro ao buscar cursos:', error);
        return res.status(500).json({ message: 'Erro ao buscar cursos' });
    }
};

// Buscar curso por ID
export const getById = async (req: Request, res: Response) => {
    try {
        const course = await service.getCourse(String(req.params.id));

        if (!course) {
            return res.status(404).json({
                message: 'Curso não encontrado'
            });
        }

        res.status(200).json(course);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar curso' });
    }
};

// Actualizar curso
export const update = async (req: Request, res: Response) => {
    try {
        const course = await service.updateCourse(String(req.params.id), req.body);

        if (!course) {
            return res.status(404).json({
                message: 'Curso não encontrado'
            });
        }

        res.status(200).json(course);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao actualizar curso' });
    }
};

// Eliminar curso
export const remove = async (req: Request, res: Response) => {
    try {
        const course = await service.deleteCourse(String(req.params.id));

        if (!course) {
            return res.status(404).json({
                message: 'Curso não encontrado'
            });
        }

        res.status(200).json({
            message: 'Curso eliminado com sucesso'
        });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao eliminar curso' });
    }
};