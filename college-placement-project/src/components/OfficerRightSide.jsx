import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { motion } from "framer-motion";
import officerBanner from '../images/officer banner.jpg';
import { useNavigate } from 'react-router-dom';

export default function ProfileRightSide() {

    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const jobs = JSON.parse(localStorage.getItem('jobs'));
  
  const gotohome = () =>{
    navigate('/');
  }
  useEffect(() => {

    const fetchStudent = async () => {
      try {
        const officer = JSON.parse(localStorage.getItem("placementofficer"));

        const res = await axios.get(`http://localhost:5000/placement/user/${officer.id}`);  
        setData(res.data);
      } catch (err) {
        console.log(err);
      }
    }
    fetchStudent();

  }, [])
  return (
    <div className='dashboard-profile ml-80'>
      <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
        <div className='m-2 p-1 bg-[white] rounded flex justify-between items-center shadow-lg'>
          <div className='p-2'>
            <p className='text-xl font-semibold '>Welcome back, <b className='text-2xl'>{data.firstName}</b> sir. ({data.department})</p>
            <p className="mt-2">
    Manage job postings, track applications, and help students achieve their career goals.
  </p>
          </div>

          <div>
            <button onClick={() => {
              gotohome();
            }} className='home-btn'><i class="fa-solid fa-house"></i> Home</button>
          </div>


        </div>

        <div className='flex p-4 gap-4'>
          <div className='applied-job p-2 font-semibold shadow-sm rounded'>
            Total Available Jobs : {Object.values(jobs).length}
          </div>
            
        </div>

        <div className='jobs p-4 '>
          <img src={officerBanner} className='h-[350px] w-[1200px] rounded shadow-lg'/>
        </div>
        </motion.div>

      
  

      </div>
  )
}
