import express from 'express' 
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { getUser, signin, registerUser , updateUser, deleteUser } from '../controllers/user.controller.js';

const router = express.Router()

router.get('/get-user' , authMiddleware , getUser);
router.post('/signin' , signin);
router.post('/signup' , registerUser);
router.patch('/update' , authMiddleware ,   updateUser);
router.delete('/delete-user' , authMiddleware , deleteUser);

export default router;
