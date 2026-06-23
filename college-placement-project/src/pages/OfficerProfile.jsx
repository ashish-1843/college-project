import React from 'react'
import OfficerLeftSide from '../components/OfficerLeftSide';
import { Outlet } from 'react-router-dom';

export default function OfficerProfile() {
  return (
    <div className='flex '>
     
        <OfficerLeftSide/>
      
      
        <Outlet/>
        
       
    </div>
  )
}
