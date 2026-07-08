import { Router } from 'express';
import { KnowledgeBaseController, createKnowledgeBaseSchema, updateKnowledgeBaseSchema } from '../controllers/KnowledgeBaseController';
import { validate } from '../middleware/validate';
import { requireAdmin } from '../middleware/requireAdmin';

const router = Router();
const controller = new KnowledgeBaseController();

router.get('/', requireAdmin, (req, res, next) => controller.list(req, res, next));

router.get('/:id', requireAdmin, (req, res, next) => controller.getById(req, res, next));

router.post('/', requireAdmin, validate(createKnowledgeBaseSchema), (req, res, next) =>
  controller.create(req, res, next)
);

router.put('/:id', requireAdmin, validate(updateKnowledgeBaseSchema), (req, res, next) =>
  controller.update(req, res, next)
);

router.delete('/:id', requireAdmin, (req, res, next) => controller.delete(req, res, next));

export default router;
