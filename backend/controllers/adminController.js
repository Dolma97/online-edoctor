import validator from "validator"
import bcrypt from "bcrypt"
import {v2 as cloudinary} from "cloudinary"
import doctorModel from "../models/doctorModel.js"
import jwt from 'jsonwebtoken'
import appointmentModel from "../models/appointmentModel.js"
import userModel from "../models/userModel.js"


//api for adding doctor
const addDoctor = async (req,res) => {

    try{
        const { name, email, password, speciality, degree, experience, about, fees, address} = req.body
        const imageFile = req.file

        
        //checking value for all data to add doctor
        if (!name || !email || !password || !speciality || !degree || !experience || !about || !fees || !address){
            return res.json({success:false,message:"Values are missing"})

        }
            

        //validating email format
        if (!validator.isEmail(email)){
            return res.json({success:false,message:"Please enter a valid email"})


        }
        //check how strong the password is
        if (password.length < 8){
            return res.json({success:false,message:"Please enter a strong password"})

        }
        //hashing doctor password
        const salt = await bcrypt.genSalt(10)//more no more encrypt time
        const hashedPassword = await bcrypt.hash(password, salt)

        //uploading img to cloudinary
        const imageUpload = await cloudinary.uploader.upload(imageFile.path, {resource_type:"image"})
        const imageUrl = imageUpload.secure_url

        //for saving data in database
        const doctorData = {
            name,
            email,
            password:hashedPassword,
            image:imageUrl,
            speciality,
            degree,
            experience,
            about,
            fees,
            address:JSON.parse(address),
            date:Date.now()

        }

        const latestDoc = new doctorModel(doctorData)
        await latestDoc.save() //save it

        res.json({success:true,message:"Doctor has been added"})


    } catch (error) {
        console.log(error);
        res.json({success:false,message:"error.message"})


    }
}

//API for admin login
const adminLogin = async(req,res) => {
    try {
       const {email,password} =  req.body
       if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
        const token = jwt.sign(email+password,process.env.JWT_SECRET)
        res.json({success:true,token})


        
       }else {
        res.json({success:false,message:"Invalid credentials"})

       }

    
        
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"error.message"})
    }


}

//API controller to list all doctors for admin panel
const doctorsList = async (req, res) => {
    try {
        const doctors = await doctorModel.find({}).select('-password')//exclude password
        res.json({success:true,doctors})
        
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"error.message"})
    }
}
//API to get all the appointments list
const appointmentsAdmin = async (req, res) => {
    try {
        const appointments = await appointmentModel.find({})
        res.json({success:true,appointments})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"error.message"})
    }

}



// api to cancel appointment from admin page
const appointmentCancel = async (req,res) => {
    try {
        const {appointmentId} = req.body
        const appointmentData = await appointmentModel.findById(appointmentId)


        await appointmentModel.findByIdAndUpdate(appointmentId, {cancelled:true})

        //releasing doctor slot
        const {docId, slotDate, slotTime} = appointmentData

        const doctorData = await doctorModel.findById(docId)

        let slots_booked = doctorData.slots_booked

        slots_booked[slotDate] = slots_booked[slotDate].filter(e => e !== slotTime)

        await doctorModel.findByIdAndUpdate(docId, {slots_booked})
        res.json({success: true, message: 'Appointment cancelled'})




    } catch (error) {
        console.log(error)
        return res.json({success:false,message:error.message})
        
    }
}

//api to create admin dashboard
const adminDashboard = async (req,res) => {
    try {

        const doctors = await doctorModel.find({})
        const users = await userModel.find({})
        const appointments = await appointmentModel.find({})

        const dashboardData = {
            doctors: doctors.length,
            appointments: appointments.length,
            patients: users.length,
            latestAppointments: appointments.reverse().slice(0,5)


        }
        res.json({success:true,dashboardData})
        
    } catch (error) {
        console.log(error)
        return res.json({success:false,message:error.message})
        
    }
}

export {addDoctor,adminLogin,doctorsList,appointmentsAdmin,appointmentCancel,adminDashboard}