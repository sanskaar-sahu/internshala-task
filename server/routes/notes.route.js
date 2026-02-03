import express from 'express'
import { authMiddleware } from '../middlewares/auth.middleware.js';
import Notes from '../models/notes.model.js';
import User from '../models/user.model.js';
import { createNote, deleteNote, getUserNotes, updateNote } from '../controllers/notes.controller.js';

const router = express.Router();

router.get('/notes' , authMiddleware , getUserNotes);
router.post('/create-note' , authMiddleware ,createNote);
router.patch('/update-notes/:id' , authMiddleware , updateNote);
router.delete('/delete-note/:id' , authMiddleware , deleteNote);

export default router