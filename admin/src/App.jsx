import React, { useContext } from 'react'
import Login from './pages/login'
import { ToastContainer, toast } from 'react-toastify';

import { AdminsContext } from './context/AdminsContext';
import Navbar from './components/Navbar';
import Leftside from './components/Leftside';
import { Route, Routes } from 'react-router-dom';
import { AdminDashboard } from './pages/Admin/AdminDashboard';
import { AppointmentList } from './pages/Admin/AppointmentList';
import AddDocfeature from './pages/Admin/AddDocfeature';
import DoctorList from './pages/Admin/DoctorList';
import { DocContext } from './context/DocContext';



const App = () => {
  
  const {adToken} = useContext(AdminsContext)
  const {dToken} = useContext(DocContext)


  return adToken || dToken ? (
    <div className='bg-[#F8F9FD]'>
      
      <ToastContainer />
      <Navbar />
      <div className='flex items-start'>
        <Leftside />
        <Routes>
          {/*Admin routes */}
          <Route path='/' element={<></>} />
          <Route path='/dashboard-admin' element={<AdminDashboard />} />
          <Route path='/appointment-list' element={<AppointmentList />} />
          <Route path='/add-doctorfeature' element={<AddDocfeature />} />
          <Route path='/doc-list' element={<DoctorList />} />

         {/*doctor routes */}
         <Route path='/doc-list' element={<DoctorList />} />
         
        </Routes>
      </div>
      
    </div>
  ) : (
    <>
    <Login />
    <ToastContainer />
    
    </>
  )
}

export default App