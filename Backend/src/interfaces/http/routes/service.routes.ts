import { Router } from 'express';
import { ServiceController, createServiceSchema, updateServiceSchema } from '../controllers/ServiceController';
import { validate } from '../middleware/validate';
import { requireAdmin } from '../middleware/requireAdmin';

const router = Router();
const controller = new ServiceController();

// Pública — el formulario de reservas necesita listarlos sin sesión de admin
router.get('/', (req, res, next) => controller.listPublic(req, res, next));

router.get('/admin', requireAdmin, (req, res, next) => controller.listAdmin(req, res, next));

router.get('/:id', requireAdmin, (req, res, next) => controller.getById(req, res, next));

router.post('/', requireAdmin, validate(createServiceSchema), (req, res, next) =>
  controller.create(req, res, next)
);

router.put('/:id', requireAdmin, validate(updateServiceSchema), (req, res, next) =>
  controller.update(req, res, next)
);

router.delete('/:id', requireAdmin, (req, res, next) => controller.delete(req, res, next));

export default router;
