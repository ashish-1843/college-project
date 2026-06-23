import React from 'react'
import Navbar from './Navbar'
import '../App.css'
import Footer from './Footer'  
import image from '../images/home-image.jpg';
import { ToastContainer } from 'react-toastify';
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div>
        <motion.div
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
        <ToastContainer/>
        <div className=''>
            <Navbar/>
        </div>
        <div className='bg-[#ccdbfd] home-section flex gap-20'>
            <div className='ml-30 mt-25'>
                <img className='home-img' src={image}/>
            </div>
            <div className='description text-center mt-60'>
                <p className='home-para'>A centralized platform to connect students, placement officers, and recruiters for smooth campus recruitment.</p>
            </div>
        </div>

        <Footer/>
        </motion.div>
    </div>


  )
}
