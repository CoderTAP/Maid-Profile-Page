import React, { useEffect, useState } from 'react'
import Title from '../../components/Maid/Title'
import { assets, cleanTypes } from '../../assets/assets'
import { supabase } from '../../supabase-client'

const AddService = () => {

  const [service, setService] = useState({
    type: '',
    category: '',
    pricePerHour: 0,
    location: '',
    description: '',
    specialNotes: '',
  })
  const [formError,setFormError] = useState('')
  const [userMail, setUserMail] = useState('')

  const UploadService = async () => {
    const {data, error} = await supabase.from('Services').insert([{
      "email" : userMail,
      "service_name" : service.type,
      "price_per_hour" : service.pricePerHour,
      "workplace" : service.category,
      "description" : service.description,
      "special_requirements" : service.specialNotes,
      "location" : service.location,

    }])

    if (error) {
      console.log("Error in insert service table", error);
      return;
    } else{
      console.log("Success in insert", data); 
    }

    const {data: datau, error: erroru} = await supabase.from('Show Me').insert({
      "email": userMail,
    })

    if (erroru) {
      console.log("Error in insert service table", erroru);
      return;
    } else{
      console.log("Success in insert", datau); 
    }

    const {data: datai, error:errori} = await supabase.from('Show Me').update({
      [String(service.type)] : true ,}) // the [] are for dynamic values
      .eq('email', userMail)


      if (errori) {
      console.log("Error in update show table", errori);
      return;
    } else{
      console.log("Success in update", datai); 
    }
  }
  


  if (!service) {
    setFormError('Please fill in all of the fields');
    return;
  }

  useEffect(() => {
    const fetchUser = async () => {
      const {data, error} = await supabase.auth.getUser();

      if (error || !data?.user) {
        console.log("Error in getting the user", error);
        return
      } else{
        setUserMail(data.user.email)
      }
    }

    fetchUser();
  }, [])
  

  const onSubmitHanlder = async (e) => {
    e.preventDefault()
  }
  return (
    <div className='px-4 py-10 md:px-10 flex-1'>
      <Title title='Add a new Serivce' subtitle='Add the details of a service you offer. Your customers will be able to see this and contact you based on what you offer.' />
      <form onSubmit={onSubmitHanlder}
        className='flex flex-col gap-5 text-gray-500 text-sm mt-6 max-w-xl'>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          <div className='flex flex-col w-full'>
            <label>Price Per Hour R</label>
            <input type="number" placeholder='100' required value={service.pricePerHour} onChange={e => setService({ ...service, pricePerHour: e.target.value })}
              className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' />
          </div>
          <div className='flex flex-col mb-1 w-full items-start gap-2'>
            <label >Choose the Cleaning type</label>
            <select required value={service.type}
              className="px-3 mt-0.5 py-2 border border-borderColor rounded-md outline-none"
              onChange={e => setService({ ...service, type: e.target.value })} >
              <option value="">Clean Type</option>
              {cleanTypes.map((type) => <option key={type} value={type}>{type}</option>)}
            </select>
          </div>
        </div>
        {/* Location and category */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          <div className='flex flex-col w-full'>
            <label>Location</label>
            <input type="text" placeholder='Midrand' required value={service.location} onChange={e => setService({ ...service, location: e.target.value })}
              className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' />
          </div>
          <div className='flex flex-col w-full'>
            <label>Place</label>
            <select className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'
              onChange={e => setService({ ...service, category: e.target.value })} value={service.category}>
              <option value="">Select a category</option>
              <option value="Residential">Houses</option>
              <option value="Commercial">Offices & Workplaces</option>
              <option value="Specialized">Special Areas e.g. Hall</option>
            </select>
          </div>

        </div>
        <label htmlFor="message" className="font-medium mt-2">Description</label>
        <textarea onChange={e => setService({ ...service, description: e.target.value })} value={service.description}
        rows="4" className="w-full mt-0.5 p-2 bg-transparent border border-slate-300 rounded-lg resize-none outline-none focus:ring-2 focus-within:ring-indigo-400 transition-all" placeholder="Give a brief description of yourself" required></textarea>

        <label htmlFor="message" className="font-medium mt-2">Special Requirements</label>
        <textarea onChange={e => setService({ ...service, specialNotes: e.target.value })} value={service.specialNotes}
        rows="5" className="w-full mt-0.5 p-2 bg-transparent border border-slate-300 rounded-lg resize-none outline-none focus:ring-2 focus-within:ring-indigo-400 transition-all" placeholder="Tell the client if there are is anything you need or expect from them " required></textarea>

        <button onClick={UploadService}
        className='flex items-center gap-2 px-4 py-2.5 mt-4 bg-primary text-white rounded-md font-medium w-max cursor-pointer'>
          <img src={assets.tick_icon} alt="" />
          Add your Service
        </button>
        {formError && <p className='error'>{formError}</p>}
      </form>
    </div>
  )
}

export default AddService
