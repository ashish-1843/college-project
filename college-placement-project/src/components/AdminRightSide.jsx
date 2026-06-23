import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { motion } from "framer-motion";
import officerBanner from '../images/officer banner.jpg';
import { useNavigate } from 'react-router-dom';

export default function AdminRightSide() {

    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [student, setStudents] = useState([]);
    const [officer, setofficer] = useState([]);
  
  const gotohome = () =>{
    navigate('/');
  }
  useEffect(() => {

    const fetchStudent = async () => {
      try {
        const admin = JSON.parse(localStorage.getItem("Admin"));
        const res = await axios.get('http://localhost:5000/placement/admin/students');
        const place = await axios.get('http://localhost:5000/placement/admin/officers');
        setStudents(res.data.student);
        setofficer(place.data.officer);
        setData(admin);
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
        <div className='w-[1100px] m-2 p-1 bg-[white] rounded flex justify-between items-center shadow-lg'>
          <div className='p-2 '>
            <p className='text-xl font-semibold '>Welcome back, <b className='text-2xl'>Admin.</b></p>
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

        <div className='flex p-4 gap-4 '>
          <div className='p-2 font-semibold shadow-lg rounded h-[100px] w-[300px] flex gap-3 items-center bg-[#edf2fb]' >
            Total Student Login :<span>{student.length}</span> 
          </div>

          <div className='p-2 font-semibold shadow-lg rounded h-[100px] w-[300px] flex gap-3 items-center bg-[#edf2fb]' >
            Total Officer Login :<span>{officer.length}</span> 
          </div>
          
        </div>

        
        </motion.div>

      
  

      </div>
  )
}
