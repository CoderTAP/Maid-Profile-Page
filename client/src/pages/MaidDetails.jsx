import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { assets, dummyCarData } from '../assets/assets'
import Loader from '../components/Loader'

const MaidDetails = () => {
  
  const {id} = useParams()
  const navigate = useNavigate()
  // change to maid in assets file and here
  const [car, setCar] = useState(null)
  const currency = import.meta.env.VITE_CURRENCY


  const handleSubmit = async (e) => {
    e.preventDefault();
  }

  useEffect(()=>{
    setCar(dummyCarData.find(car => car._id === id))
  },[id])

    return car ? (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 mt-16'>
      
      <button onClick={()=> navigate(-1)} className='flex items-center gap-2 mb-6 text-gray-500 cursor-pointer'>
        <img src={assets.arrow_icon} alt='arrow' className='rotate-180 opacity-65'/>
        View maids
      </button>

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12'>
        {/* Left: Maid Image & Details */}
        <div className='lg:col-span-2'>
          <img src={car.image} alt="" 
          className='w-full h-auto md:max-h-100 object-cover rounded-xl mb-6 shadow-md'/>
          <div className='space-y-6'>
            <div>
              <h1 className='text-3xl font-bold'>{car.brand} {car.model}</h1>
              <p className='text-gray-500 text-lg'>{car.category} : {car.year}</p>
            </div>
            <hr className='border-borderColor my-6' />
            <div className='grid grid-cols-2 sm:grid-cols-4 gap-4'>
              {[ 
                // Name and Surname
                {icon: assets.users_icon, text: `${car.seating_capacity} Seats`},
                // Years of experience
                {icon: assets.fuel_icon, text: car.transmission},
                {icon: assets.car_icon, text: car.fuel_type},
                {icon: assets.location_icon, text: car.location},
              ].map(({icon, text})=>(
                <div key={text} className='flex flex-col items-center bg-light p-4 rounded-lg'>
                  <img src={icon} alt="" className='h-5 mb-2'/>
                  {text}
                </div>
              ))}
            </div>

            {/* Description */}
            <div>
              <h1 className='text-xl font-medium mb-3'>Description</h1>
              <p className='text-gray-500'>{car.description}</p>
            </div>

            {/* Services */}
            <div>
              <h1 className='text-xl font-medium mb-3'>Services</h1>
              <ul className='grid grid-cols-1 sm:grid-cols-2 gap-2'>
                {
                  ["Deep Clean", "General House Cleaning", "Move-In/Move-Out Cleaning", 
                     "Appliance Cleaning", "Carpet & Upholstery Cleaning", "Window Cleaning", 
                    "Laundry and Ironing Services"].map((item)=>(
                      <li key={item} className='flex items-center text-gray-500'>
                        <img src={assets.check_icon} className='h-4 mr-2' alt="" />
                        {item}
                      </li>
                    ))
                }
              </ul>
         
            </div>

          </div>
        </div>

        {/* Right: Hire Form */}
        <form onSubmit={handleSubmit}
        className='shadow-lg h-max sticky top-18 rounded-xl p-6 space-y-6 text-gray-500'>
          
          <p className='flex items-center justify-between text-2xl text-gray-800 font-semibold'>{currency}{car.pricePerDay}
            <span className='text-base text-gray-400 font-normal'>per day</span></p>
           
            <hr className='border-borderColor my-6'/>

            <div className='flex flex-col gap-2'>
              <label htmlFor="cleaning-date">Pick a Date</label>
              <input type="date" required id='cleaning-date' min={new Date().toISOString().split('T')[0]}
              className='border border-borderColor px-3 py-2 rounded-lg'/>
            </div>
           
            <div className='flex flex-col gap-2'>
              <label htmlFor="backup-cleaning-date">Get a Backup Date</label>
              <input type="date" required id='backup-cleaning-date' min={new Date().toISOString().split('T')[0]}
              className='border border-borderColor px-3 py-2 rounded-lg'/>
            </div>
            
            <button className='w-full bg-primary hover:bg-primary-dull transition-all py-3 font-medium text-white rounded-xl cursor-pointer'>Book Now</button>

            <p className='text-sm text-center'>Ensure that you or someone is available at the dates</p>
       
        </form>
      </div>  
   
    </div>
  ) : <Loader />
}

export default MaidDetails
