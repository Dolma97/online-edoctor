import React from 'react'
import img from "../assets/assets/images.jpg"

const Contact = () => {

  return (
    <div>
      

      <div className='text-center text-2xl pt-10 text-gray-500'>
        <p>CONTACT <span className='text-gray-700 font-semibold'>US</span></p>
      </div>

      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28 text-sm'>
        <img className='w-full md:max-w-[360px]' src={img} alt="" />

        <div className='flex flex-col justify-center items-start gap-6'>
            <p className='font-semibold text-lg text-gray-600'>Our Office</p>
            <p className='text-gray-500'>Chabahil, Kathmandu</p>
            <p className='text-gray-500'>Tel : 576738765657 <br /> Email : edoctor@gmail.com</p>
            <p className='font-semibold text-lg text-gray-600'>Careers</p>
            <p className='text-gray-500'>Learn more about our teams and job openings</p>
            <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>Explore jobs</button>
        </div>

      </div>

    </div>
    
  )
}

export default Contact