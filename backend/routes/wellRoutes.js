import express from 'express';
import {
    getWells,
    getWellById,
    createWell,
    updateWell,
    deleteWell,
    getWellStats,
} from '../controllers/wellController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
    .get(protect, getWells)
    .post(protect, admin, createWell);

router.get('/stats', protect, getWellStats);

router.route('/:id')
    .get(protect, getWellById)
    .put(protect, admin, updateWell)
    .delete(protect, admin, deleteWell);

export default router;
