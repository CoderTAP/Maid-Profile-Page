import React, { useEffect, useState } from 'react'
import { assets, dummyUserData } from '../../assets/assets'
import { Link } from 'react-router-dom';
import { supabase } from '../../supabase-client';
import { fetchUser } from '../../UserDetails';



const NavbarMaid = () => {

  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
   const getInfo = async () => {
    const details = await fetchUser();
    if (details) {
      setUserInfo(details);
      setLoading(false);
    }
   }

   getInfo();
  }, [])
  



  return (
    <div className='flex items-center justify-between px-6 md:px-10 py-4 text-gray-500 border-b border-borderColor relative transition-all'>
      <Link to='/'>
        <img src={assets.logo} alt="" className='h-7' />
      </Link>
      <p>Welcome, {userInfo?.firstName && userInfo?.lastName
        ? `${userInfo.firstName} ${userInfo.lastName}`
        : 'Owner'}</p>
    </div>
  )
}

export default NavbarMaid
