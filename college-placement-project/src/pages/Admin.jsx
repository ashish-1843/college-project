import React from 'react'
import { Outlet } from 'react-router-dom'
import AdminLeftSide from '../components/AdminLeftSide'
import { motion } from "framer-motion";

export default function Admin() {
  return (
    <div className='flex '>
        <motion.div
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
           <AdminLeftSide/>
         
         
           <Outlet/>
           
          </motion.div>
       </div>
  )
}
