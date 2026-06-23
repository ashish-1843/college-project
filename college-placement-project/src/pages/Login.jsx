import React, { useState } from 'react'
import '../CSS/login.css'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import loginImg from '../images/login img.jpg';
import { motion } from "framer-motion";

export default function Login() {

  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handlechange = (e) => {
    setForm({ ...form, [e.target.name]: [e.target.value] });
  }

  const submithandler = async (e) => {
    e.preventDefault();

    try {
    
      const res = await axios.post("http://localhost:5000/placement/login", form);
      console.log(res);
      if (res.data.student.role == "Student") {
        localStorage.setItem("student", JSON.stringify(res.data.student));
        toast.success(res.data.message);
        setTimeout(() => {
          navigate('/login/student');
        }, 1000);
      }
      else if (res.data.student.role == "placement officer") {
        
        localStorage.setItem("placementofficer", JSON.stringify(res.data.student));
        toast.success(res.data.message);
        setTimeout(() => {
          navigate('/login/placement-officer');
        }, 1000);
      }
      else if(res.data.student.role == "Admin"){
        localStorage.setItem("Admin", JSON.stringify(res.data.student));
        toast.success(res.data.message);
        setTimeout(() => {
          navigate('/login/admin');
        }, 1000);
      }
      console.log(res.data);
      

    }
    catch (err) {
      toast.error(err.response.data.message);
    }
  }


  return (
    <div className='container w-full login'>
      <motion.div
                              initial={{ opacity: 0, y: -50 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.5 }}
                          >
      <ToastContainer />
      <div className='container-fluid flex gap-5 login-container justify-evenly'>
        <div className='img-div'>
          <img src={loginImg} className='login-img' />
        </div>

        <form className='login-form' onSubmit={submithandler} method='POST' autoComplete='off'>
          <h1>Log in</h1>
          <hr className='hr'></hr>
          <label for='email'>Enter Email </label>
          <div className="input-group">
            <span className="input-group-text"><i class="fa-solid fa-envelope" /></span><input type='email' name='email' placeholder='Enter email' onChange={handlechange} />
          </div>

          <label for='password'>Enter Password </label>
          <div className="input-group">
            <span className="input-group-text"><i class="fa-solid fa-lock" /></span><input type='password' name='password' placeholder='Enter password' onChange={handlechange} />
          </div>

          <button className='login-btn'>Log in <i class="fa-solid fa-arrow-right-to-bracket"></i></button>
          <spna className='register-link-span'>Don't have an account? <Link to='/register' className='register-link'>Register</Link></spna>
        </form>


      </div>
    </motion.div>
    </div>
  )
}
