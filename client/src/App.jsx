import React, { useState, useEffect } from 'react'
import Navvbar from './components/Navvbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import MaidProfile from './pages/MaidProfile'
import MaidDetails from './pages/MaidDetails'
import Home from './pages/Home'
import MyBookings from './pages/MyBookings'
import Layout from './pages/Maid/Layout'
import Dashboard from './pages/Maid/Dashboard'
import Portfolio from './pages/Maid/Portfolio'
import ManageJobs from './pages/Maid/ManageJobs'
import Message from './pages/Maid/Message'
import Help from './pages/Maid/Help'
import Rating from './pages/Maid/Rating'
import Calender from './pages/Maid/Calender'
import AddService from './pages/Maid/AddService'
import Login from './components/Login'
import { supabase } from './supabase-client'

const App = () => {

  const [showLogin, setShowLogin] = useState(false)
  const isOwnerPath = useLocation().pathname.startsWith('/owner')
  const [session, setSession] = useState(null)
  
  const fetchSession = async (params) => {
    const currSession = await supabase.auth.getSession();
    console.log('User has been active');
    setSession(currSession.session);
  };


  useEffect(() => {
    fetchSession()

    const {data: authListener} = supabase.auth.onAuthStateChange(
      (_event, session) => {
        // listen for events
        setSession(session);
      }
    );
    // to prevent memory leaks NB
    return ()=>{
      authListener.subscription.unsubscribe();
    }
  }, [])
  

  return (
    <>
      {showLogin && <Login setShowLogin={setShowLogin}/>}
      
      {!isOwnerPath && <Navvbar setShowLogin={setShowLogin} />}

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/maids' element={<MaidProfile />} />
        <Route path='/maid-details/:id' element={<MaidDetails />} />
        <Route path='/my-bookings' element={<MyBookings />} />
        <Route path='/owner' element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path='manage-jobs' element={<ManageJobs />} />
          <Route path='my-pages' element={<Portfolio />} />
          <Route path='messages' element={<Message />} />
          <Route path='help' element={<Help />} />
          <Route path='add-service' element={<AddService />} />
          <Route path='calender' element={<Calender />} />
          <Route path='ratings' element={<Rating />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
