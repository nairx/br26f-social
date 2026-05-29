import React, { useContext } from 'react'
import Header from './Header'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'
import { AppContext } from '../App'
export default function RootLayout() {
  const {user} = useContext(AppContext)
  return (
    <div>
      {user?.email &&  <Header/> }
       
        <Outlet/>
       {user?.email &&  <Footer/> }
    </div>
  )
}
