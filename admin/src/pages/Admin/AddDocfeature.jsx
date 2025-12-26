import React, { useState, useEffect } from 'react';
import img from "../../assets/defaultprofile.jpeg";
import { useContext } from 'react';
import { AdminsContext } from '../../context/AdminsContext';
import { toast } from 'react-toastify';
import axios from 'axios';

const AddDocfeature = () => {
  const [docImg, setDocImg] = useState(null);
  const [name,setName] = useState('')
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [experience,setExperience] = useState('1 year')
  const [fees,setFees] = useState('')
  const [about,setAbout] = useState('')
  const [speciality,setSpeciality] = useState('General physician')
  const [degree,setDegree] = useState('')
  const [address1,setAddress1] = useState('')
  const [address2,setAddress2] = useState('')
  


  // Clean up object URLs to prevent memory leaks
  useEffect(() => {
    return () => {
      if (docImg) {
        URL.revokeObjectURL(docImg);
      }
    };
  }, [docImg]);



  const { backendUrl, adToken } = useContext(AdminsContext)

  const onSubmitHandler = async (event) => {
    event.preventDefault() //prevent page to reload

    try {
      if (!docImg) {
        return toast.error('no any image were selected')
      }

      const formData = new FormData()

      formData.append('image',docImg)
      formData.append('name',name)
      formData.append('email',email)
      formData.append('password',password)
      formData.append('experience',experience)
      formData.append('fees',Number(fees))
      formData.append('about',about)
      formData.append('speciality',speciality)
      formData.append('degree',degree)
      formData.append('address',JSON.stringify({line1:address1,line2:address2}))

      //formdata console log
      formData.forEach((value,key)=>{
        console.log(`${key} : ${value}`);
      })

      const {data} = await axios.post(backendUrl + '/api/admin/add-doctor',formData, { headers: {'Content-Type' : 'multipart/form-data', 'adToken' : adToken}});
     

      //after success to make them blank again
      if (data.success) {
        toast.success(data.message)
        setDocImg(null)
        setName('')
        setEmail('')
        setPassword('')
        
        setFees('')
        setAbout('')
        
        setDegree('')
        setAddress1('')
        setAddress2('')

      }else{
        toast.error(data.message)
        console.log(error)
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error(error.response?.data?.message || "Failed to add doctor");
      
    }

  }

  return (
    <form onSubmit={onSubmitHandler} className='m-5 w-full'>
      <p className='mb-3 text-lg font-medium'>Add new doctor</p>

      <div className='bg-white px-8 py-8 border rounded w-full max-w-4xl max-h-[80vh] overflow-y-scroll'>
        <div className='flex items-center gap-4 mb-8 text-gray-500'>
          <label htmlFor="doc-img">
            <img 
              className='w-16 bg-gray-100 rounded-full cursor-pointer' 
              src={docImg ? URL.createObjectURL(docImg) : img} 
              alt="Doctor profile" 
            />
          </label>

          <input 
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                setDocImg(e.target.files[0]);
              }
            }}
            type="file" 
            id="doc-img" 
            accept="image/*"  // Only accept image files
            hidden 
          />
          <p>upload pic</p>
        </div>

        <div className='flex flex-col lg:flex-row items-start gap-10 text-gray-600'>
          <div className='w-full lg:flex-1 flex flex-col gap-4'>
          <div className='flex- flex flex-col gap-1'>
            <p>Full Name</p>
            <input onChange={(e) => setName(e.target.value)} value={name} className='border rounded px-3 py-2' type="text" placeholder='Name' required />
          </div>

          <div className='flex- flex flex-col gap-1'>
            <p>Email</p>
            <input onChange={(e) => setEmail(e.target.value)} value={email} className='border rounded px-3 py-2'  type="email" placeholder='Email' required />
          </div>

          <div className='flex- flex flex-col gap-1'>
            <p>Password</p>
            <input onChange={(e) => setPassword(e.target.value)} value={password} className='border rounded px-3 py-2'  type="password" placeholder='Password' required />
          </div>

          <div className='flex- flex flex-col gap-1'>
            <p>Experience</p>
            <select onChange={(e) => setExperience(e.target.value)} value={experience} className='border rounded px-3 py-2'  name="" id="">
              <option value="1 year">1 year</option>
              <option value="2 year">2 year</option>
              <option value="3 year">3 year</option>
              <option value="4 year">4 year</option>
              <option value="5 year">5 year</option>
              <option value="6 year">6 year</option>

              <option value="7 year">7 year</option>
              <option value="8 year">8 year</option>
              <option value="9 year">9 year</option>
              <option value="10 year">10 year</option>
              <option value="11 year">11 year</option>
              <option value="12 year">12 year</option>
              <option value="13 year">13 year</option>

              <option value="14 year">14 year</option>
              <option value="15 year">15 year</option>
            </select>
          </div>

          <div className='flex- flex flex-col gap-1'>
            <p>Fees</p>
            <input onChange={(e) => setFees(e.target.value)} value={fees} className='border rounded px-3 py-2'  type="number" placeholder='fees' required />
          </div>

          </div>

          

          

          
        

        <div className='w-full lg:flex-1 flex flex-col gap-4'>
          <div className='flex- flex flex-col gap-1'>
            <p>Speciality</p>
            <select onChange={(e) => setSpeciality(e.target.value)} value={speciality} className='border rounded px-3 py-2'  name="" id="">
              <option value="General physician">General physician</option>
              <option value="Gynecologist">Gynecologist</option>
              <option value="Dermatologist">Dermatologist</option>
              <option value="Neurologist">Neurologist</option>
              <option value="Cardiologist">Cardiologist</option>
              <option value="Pediatricians">Pediatricians</option>
            </select>
          </div>

          <div className='flex- flex flex-col gap-1'>
            <p>Education</p>
            <input onChange={(e) => setDegree(e.target.value)} value={degree} className='border rounded px-3 py-2'  type="text" placeholder='Education' required />
          </div>

          <div className='flex- flex flex-col gap-1'>
            <p>Address</p>
            <input onChange={(e) => setAddress1(e.target.value)} value={address1} className='border rounded px-3 py-2'  type="text" placeholder='address 1' required />
            <input onChange={(e) => setAddress2(e.target.value)} value={address2} className='border rounded px-3 py-2'  type="text" placeholder='address 2' required />
          </div>
        </div>

        <div>
            <p className='mt-4 mb-2'>About</p>
            <textarea onChange={(e) => setAbout(e.target.value)} value={about} className='w-full px-4 pt-2 border rounded' type="text" placeholder='about doctor' rows={5} required />
        </div>
         </div>
        <button type='submit' className='bg-primary px-10 py-3 mt-4 text-white rounded'>Add doctor</button>




      </div>

    </form>
  )
}

export default AddDocfeature

