import React from 'react'
import { IoPersonCircleOutline } from "react-icons/io5";
const Reviews = () => {
  return (
    <div className=' items-center justify-between  rounded-lg px-6 sm:px-10 md:px-14 lg:px-12 my-20 md:mx-10 py-10'>
        <div className='text-center text-2xl font-medium mb-10'>
            <p>What our users have to say</p>
        </div>

        <div>
            <p className='text-center'>Very good application.<br />
             Well thaught about booking appointments. </p>

             <div className='flex flex-row justify-center gap-2 m-2'>
                <IoPersonCircleOutline />
                <p >Sammy Tinnu</p>
             </div>
        </div>


    </div>
  )
}

export default Reviews