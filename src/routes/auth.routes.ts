import express from 'express';
import { getUserData, login, register } from '../controllers/app/auth.controller.js';
const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', getUserData);

export default router;