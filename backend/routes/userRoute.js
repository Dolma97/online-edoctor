import express from 'express'
import { registerUser,userLogin,getProfileinfo,updateProfileinfo,bookAppointment,listAppointment,cancelAppointment } from '../controllers/userController.js'
import authUser from '../middlewares/authUser.js'
import upload from '../middlewares/multer.js'

const userRouter = express.Router()

userRouter.post('/register',registerUser)
userRouter.post('/login',userLogin)

userRouter.get('/get-profile',authUser,getProfileinfo)
userRouter.post('/update-profile',upload.single('image'),authUser,updateProfileinfo)

userRouter.post('/book-appointment',authUser,bookAppointment)
userRouter.get('/appointments',authUser,listAppointment)
userRouter.post('/cancel-appointment',authUser,cancelAppointment)
export default userRouter