import { Router } from 'express';
import * as controller from '../controllers/news.controller.js';
import upload from '../middleware/upload.js';

const router = Router();

// Criar notícia
router.post('/', upload.single('image'), controller.create);

// Listar todas as notícias
router.get('/', controller.getAll);

// Buscar notícia por ID
router.get('/:id', controller.getById);

// Actualizar notícia
router.put('/:id', upload.single('image'), controller.update);

// Eliminar notícia
router.delete('/:id', controller.remove);

export default router;