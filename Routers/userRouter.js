import express from 'express';
import { CreatenewUser, userLogin } from '../controllers/userController.js';


const userRouter = express.Router();

userRouter.post('/',CreatenewUser)
userRouter.post('/login',userLogin)


export default userRouter;