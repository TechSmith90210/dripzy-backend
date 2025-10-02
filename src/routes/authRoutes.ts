import express from 'express';
import { getUserData, login, register } from '../controllers/app/authController.js';
const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', getUserData);

export default router;