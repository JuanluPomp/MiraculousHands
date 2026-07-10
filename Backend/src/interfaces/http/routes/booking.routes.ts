import { Router } from 'express';
import { BookingController, createBookingSchema, updateBookingSchema } from '../controllers/BookingController';
import { validate } from '../middleware/validate';
import { requireAdmin } from '../middleware/requireAdmin';

const router = Router();
const controller = new BookingController();

router.post('/', validate(createBookingSchema), (req, res, next) =>
  controller.create(req, res, next)
);

router.get('/admin', requireAdmin, (req, res, next) => controller.listAdmin(req, res, next));

router.put('/:id', requireAdmin, validate(updateBookingSchema), (req, res, next) =>
  controller.update(req, res, next)
);

router.delete('/:id', requireAdmin, (req, res, next) => controller.delete(req, res, next));

export default router;
