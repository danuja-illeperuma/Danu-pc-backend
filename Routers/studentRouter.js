import express from 'express';
import { addStudent, getStudentProfile, StudentCount } from '../controllers/studentController.js';

const studentRouter = express.Router();

studentRouter.get('/', getStudentProfile);

studentRouter.post('/', addStudent);

studentRouter.put("/",StudentCount);

export default studentRouter;