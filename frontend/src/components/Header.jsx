import React from 'react'
import { FaAngleRight } from "react-icons/fa";
import fam from "../assets/assets/fam.jpg"
import logo from "../assets/assets/logo.png"

const Header = () => {
  return (
    <div className='flex flex-col md:flex-row flex-wrap bg-bgg rounded-lg px-6 md-px-10 lg:px-20'>
        {/*left div*/}
        <div className='md-w-1/2 flex flex-col items-start justify-center gap-4 py-10 m-auto md:py-[10vw] md:mb-[-30px]'>
            <p className='text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight md:leading-tight lg:leading-tight'>Upgrade appointments 
                <br />
             with us
             </p>
             <a href="#speciality" className='Flex items-center flex flex-row gap-2 bg-white px-8 py-3 rounded-full tex-gray-600 text-sm m-auto md:m-0 hover:scale-105 transition-all duration-300'> 
                Book Appointment<FaAngleRight className='w-3'/>
             </a>
        </div>
        {/*right div*/}
        <div className='md:w-1/2 relative'>
            <img className='p-6 h-full w-full md:absolute bottom-0 h-auto rounded-lg' src={fam} alt="" />
        </div>
    </div>
  )
}

export default Header