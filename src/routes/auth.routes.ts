import express from 'express';
import { getUserData, login, register, googleLogin } from '../controllers/app/auth.controller.js';
const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/google-login', googleLogin);
router.get('/me', getUserData);

export default router;