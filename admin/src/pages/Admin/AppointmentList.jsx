import React from 'react'
import { useContext } from 'react'
import { AdminsContext } from '../../context/AdminsContext'
import { useEffect } from 'react'
import { AppContext } from '../../context/AppContext'
import cancel from '../../assets/cancel.png'

export const AppointmentList = () => {

  const {adToken, appointments, getAppointmentList, cancelAppointment} = useContext(AdminsContext)

  const {calculateuserAge,slotDateFormat,currency} = useContext(AppContext)

  useEffect(()=>{
    if (adToken) {
      getAppointmentList()
    }

  },[adToken])
  
  return (
    <div className='w-full max-w-6xl m-5'>
      <p className='mb-3 text-lg font-medium'>Appointment List</p>

      <div className='bg-white border rounded text-sm max-h-[80vh] min-h-[60vh] overflow-y-scroll'>
        <div className='hidden sm:grid grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] grid-flow-col py-3 px-6 border-b'>
          <p>#</p>
          <p>Patient</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Doctor</p>
          <p>Fees</p>
          <p>Actions</p>
        </div>

      {appointments.map((item,index) => 
      (
        <div className='flex flex-wrap justify-between max-sm:gap-2 sm:grid sm:grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] items-center text-gray-500 py-3 px-6 border-b hover:bg-gray-50' key={index}>
          <p className='max-sm:hidden'>{index+1}</p>

          <div className='flex items-center gap-2'>
            <img className='w-8 rounded-full' src={item.userData.image} alt="" /> <p>{item.userData.name}</p>

          </div>
          <p className='max-sm:hidden'>{calculateuserAge(item.userData.dob)}</p>
          <p>{slotDateFormat(item.slotDate)}, {item.slotTime}</p>

          <div className='flex items-center gap-2'>
            <img className='w-8 rounded-full ' src={item.docData.image} alt="" /> <p>{item.docData.name}</p>

          </div>

          <p>{currency}{item.amount}</p>

          {
            item.cancelled 
            ? <p className='text-red-400 text-xs font medium'>Cancelled</p>
            : <img onClick={()=>cancelAppointment(item._id)} className='w-6 cursor-pointer rounded-full border gray-100 ' src={cancel} alt=""/>
          }

          

        </div>
      ))}

      </div>
    </div>
  )
}
