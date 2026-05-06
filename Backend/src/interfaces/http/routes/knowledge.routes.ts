import { Router } from 'express';
import { KnowledgeController, createKnowledgeSchema, updateKnowledgeSchema } from '../controllers/KnowledgeController';
import { validate } from '../middleware/validate';

const router = Router();
const controller = new KnowledgeController();

router.get('/', (req, res, next) => controller.list(req, res, next));

router.post('/', validate(createKnowledgeSchema), (req, res, next) =>
  controller.create(req, res, next)
);

router.put('/:id', validate(updateKnowledgeSchema), (req, res, next) =>
  controller.update(req, res, next)
);

router.delete('/:id', (req, res, next) => controller.delete(req, res, next));

export default router;
