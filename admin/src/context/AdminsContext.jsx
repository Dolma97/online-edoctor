import axios from "axios";
//import { set } from "mongoose";
import { createContext, useState } from "react";
import { toast } from "react-toastify";

export const AdminsContext = createContext()

const AdminsContextProvider = (props) => {

    const [adToken,setAdToken] = useState(localStorage.getItem('adToken')?localStorage.getItem('adToken'):'')

    const [doctors,setDoctors] = useState([])

    const [appointments, setAppointments] = useState([])

    const [dashData, setDashData] = useState(false)

    const backendUrl = import.meta.env.VITE_BACKEND_URL 

    const getDocList = async () => {
        try {
            const {data} = await axios.post(backendUrl + '/api/admin/doc-list', {}, {headers:{adToken}})
            if (data.success) {
                setDoctors(data.doctors)
                console.log(data.doctors)
            } else{
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
            console.log(error)
        }
       
    }  

    const changeAvailability = async (docId) => {

        try {
            const {data} = await axios.post(backendUrl + '/api/admin/availability-change', {docId},{headers:{adToken}})
            if (data.success) {
                toast.success(data.message)
                getDocList()
                
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
            
        }
    }

    const getAppointmentList = async () => {
        try {
            const { data } = await axios.get(backendUrl+'/api/admin/appointments', {headers:{adToken}})
            if (data.success) {
                setAppointments(data.appointments)
                console.log(data.appointments)
                
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }
    //cancellation from admin
    const cancelAppointment = async (appointmentId) =>{
        try {
            const {data} = await axios.post(backendUrl + '/api/admin/cancel-appointment',{appointmentId},{headers:{adToken}})
            if (data.success) {
                toast.success(data.message)
                getAppointmentList()
                
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            toast.error(error.message)
        }
    }

    const getDashData = async () =>{
        try {
            const {data} = await axios.get(backendUrl + '/api/admin/dashboard', {headers:{adToken}})

            if (data.success) {
                setDashData(data.dashboardData)
                console.log(data.dashboardData);
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    const value = {
        adToken,setAdToken,
        backendUrl,doctors,
        getDocList, changeAvailability,
        appointments, setAppointments,
        getAppointmentList,
        cancelAppointment,
        dashData, getDashData

    }
    
    return (
        <AdminsContext.Provider value={value}>

            {props.children}
        </AdminsContext.Provider>
    )

}

export default AdminsContextProvider