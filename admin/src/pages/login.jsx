import React, { useContext, useState } from 'react'
import { AdminsContext } from '../context/AdminsContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { DocContext } from '../context/DocContext'

const Login = () => {

    const [state,setState] = useState('Admin')

    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')

    const {setAdToken,backendUrl} = useContext(AdminsContext)
    const {setDToken} = useContext(DocContext)

    const onSubmitHandler = async (event) => {
        event.preventDefault() 

        try {
            //api call
            if(state === 'Admin'){

                const {data} = await axios.post(backendUrl + '/api/admin/login',{email,password})//email,pwd from input fields
                if (data.success) { 
                    localStorage.setItem('adToken',data.token)
                    setAdToken(data.token)
                    
                }else{
                    toast.error(data.message)
                }

            }else{
                const {data} = await axios.post(backendUrl + '/api/doctor/login', {email, password})
                if (data.success) { 
                    localStorage.setItem('dToken',data.token)
                    setDToken(data.token)
                    console.log(data.token);
                    
                }else{
                    toast.error(data.message)
                }


            }
            
        } catch (error) {
            
        }

    }


  return (
    <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
        <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg'>
            <p className='text-2xl font-semibold m-auto text-primary'><span className='text-primary'>{state} </span>Login</p>
            <div>
                <p className='w-full'>Email</p>  
                <input onChange={(e)=>setEmail(e.target.value)} value={email} className='border border-primary rounded w-full p-2 mt-1' type='email' required />
            </div>
            <div>
                <p className='w-full'>Password</p>
                <input onChange={(e)=>setPassword(e.target.value)} value={password} className='border border-primary rounded w-full p-2 mt-1' type='Password' required />
            </div>
            <button className='bg-primary text-white w-full py-2 rounded-md text-base'>Login</button>

            {
                state === 'Admin'
                ? <p>Doctor Login?<span className='text-primary underline cursor pointer' onClick={()=>setState('Doctor')}>Click here</span></p>
                : <p>Admin Login?<span className='text-primary underline cursor pointer' onClick={()=>setState('Admin')}>Click here</span></p>
            }
        </div>
        

    </form>
    
  )
}

export default Login