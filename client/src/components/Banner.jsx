import React from 'react'
import { assets } from '../assets/assets'

const Banner = () => {
  return (
    <div className='flex flex-col md:flex-row md:items-start items-center justify-between px-8 min-md:pl-14 pt-10 bg-gradient-to-r from-[#0558FE] to-[#A9CFFF] max-w-6xl mx-3 md:mx-auto rounded-2xl overflow-hidden'>
      
      <div className='text-white'>
        <h2 className='text-3xl font-medium'>Do you want to be a maid!</h2>
        <p className='mt-2'>Earn More by growing your client base. Stop being under the radar</p>
        <p className='max-w-130'>We will connect you to houses that need you to brighten their homes in your area. we ensure your saftey and secure payment. We have a booking system that will allow you to plan a schedule. Make your job easier with us today.</p>
        
        <button 
        className='px-6 py-2 bg-white hover:bg-slate-100 transition-all text-primary rounded-lg text-sm mt-4 cursor-pointer'>Sign Up Today</button>
      </div>

      <img src={assets.banner_car_image} alt="car" className='max-h-45 mt-10' />
    </div>
  )
}

export default Banner
