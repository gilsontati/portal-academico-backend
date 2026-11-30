import { Request, Response } from 'express';
import * as service from '../services/event.service.js';

export const create = async (req: Request, res: Response) => {
    try {
        const event = await service.createEvent(req.body)
        res.status(201).json(event)
    } catch (error) {
        res.status(500).json({ message: 'Erro ao criar evento' })
    }
}



export const getAll = async (req: Request, res: Response) => {
    try {
        const events = await service.getEvents()
        res.json(events)
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar eventos' })
    }
}



export const getById = async (req: Request, res: Response) => {
    try {
        const event = await service.getEvent(String(req.params.id))

        if (!event) return res.status(404).json({ message: 'Evento não encontrado' })

        res.json(event)
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar evento' })
    }
}



export const update = async (req: Request, res: Response) => {
    try {
        const event = await service.updateEvent(String(req.params.id), req.body)

        if (!event) return res.status(404).json({ message: 'Evento não encontrado' })

        res.json(event)
    } catch (error) {
        res.status(500).json({ message: 'Erro ao actualizar evento' })
    }
}



export const remove = async (req: Request, res: Response) => {

    try {
        const event = await service.deleteEvent(String(req.params.id))

        if (!event) return res.status(404).json({ message: 'Evento não encontrado' })

        res.json({ message: 'Evento eliminado com sucesso' })
    } catch (error) {
        res.status(500).json({ message: 'Erro ao eliminar evento' })
    }
}