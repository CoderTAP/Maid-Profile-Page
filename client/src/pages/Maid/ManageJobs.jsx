import React, { useEffect, useState } from 'react'
import { dummyCarData } from '../../assets/assets'

const ManageJobs = () => {
  
  const [jobs, setJobs] = useState([])

  const fetchJobs = async () => {
    setJobs(dummyCarData)
  }

  useEffect(()=>{
    fetchJobs()
  },[])
  
  return (
    <div className=''>
      
    </div>
  )
}

export default ManageJobs
