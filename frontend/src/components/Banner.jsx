import React from 'react';
import banner from '../assets/banner.svg';
import { useNavigate } from 'react-router-dom';

const Banner = () => {

    const navigate = useNavigate()


  return (
    <div className='flex flex-col md:flex-row items-center justify-between bg-primary rounded-lg px-6 sm:px-10 md:px-14 lg:px-12 my-20 md:mx-10 py-10'>
      {/* Right div (Content) */}
      <div className='text-center md:text-left mb-8 md:mb-0'>
        <p className='text-white text-2xl sm:text-3xl font-bold mb-4'>
          Create Account Now
        </p>
        <p className='text-white text-lg sm:text-xl mb-6'>
          Healthcare services at one stop!
        </p>
        <button  onClick={()=>{navigate('/login'); scroll(0,0)}} className='bg-white text-primary font-semibold py-2 px-6 rounded-full hover:bg-gray-100 transition duration-300'>
          Create account
        </button>
      </div>

      {/* Left div (Image) */}
      <div className='w-80 h-80'>
        <img src={banner} alt="Healthcare Banner" className='w-full h-full object-contain' />
      </div>
    </div>
  );
};

export default Banner;