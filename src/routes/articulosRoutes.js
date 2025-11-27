import { Router } from 'express';
import { obtenerArticulos, crearArticulo } from '../controllers/articulosController.js';

const router = Router();

router.get('/', obtenerArticulos);
router.post('/', crearArticulo);

export default router;
