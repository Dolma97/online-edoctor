import express from 'express'
import { addDoctor,adminLogin, doctorsList,appointmentsAdmin,appointmentCancel,adminDashboard } from '../controllers/adminController.js'
import upload from '../middlewares/multer.js'
import authAdmin from '../middlewares/authAdmin.js'
import { changeAvailability } from '../controllers/doctorController.js'

const adminRouter = express.Router()
//endpoint, middleware, controller
adminRouter.post('/add-doctor',authAdmin, upload.single('image'),addDoctor)
adminRouter.post('/login', adminLogin)
adminRouter.post('/doc-list',authAdmin, doctorsList) 
adminRouter.post('/doc-list',authAdmin, doctorsList)
adminRouter.post('/availability-change',authAdmin, changeAvailability)
adminRouter.get('/appointments',authAdmin,appointmentsAdmin)
adminRouter.post('/cancel-appointment',authAdmin,appointmentCancel)
adminRouter.get('/dashboard',authAdmin,adminDashboard)

export default adminRouter