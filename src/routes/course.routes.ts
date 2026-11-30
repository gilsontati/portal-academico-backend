import { Router } from 'express';
import * as controller from '../controllers/course.controller.js';
import upload from '../middleware/uploadCourse.js';

const router = Router();

// Criar curso
router.post('/', upload.single('image'), controller.create);

// Listar todos os cursos
router.get('/', controller.getAll);

// Buscar curso por ID
router.get('/:id', controller.getById);

// Actualizar curso
router.put('/:id', upload.single('image'), controller.update);

// Eliminar curso
router.delete('/:id', controller.remove);

export default router;