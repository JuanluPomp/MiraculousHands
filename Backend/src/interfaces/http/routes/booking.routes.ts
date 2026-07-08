import { Router } from 'express';
import { BookingController, createBookingSchema } from '../controllers/BookingController';
import { validate } from '../middleware/validate';

const router = Router();
const controller = new BookingController();

router.post('/', validate(createBookingSchema), (req, res, next) =>
  controller.create(req, res, next)
);

export default router;
