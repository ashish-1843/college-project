import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import { motion } from "framer-motion";

export default function ProfileRightSide() {
  const [data, setData] = useState([]);
  const [jobData, setJobData] = useState([]);
  const [applied, setApplied] = useState([]);

  const navigate = useNavigate();

  const gotohome = () => {
    navigate('/');
    toast.success("Welcome to home page.")
  }

  const jobAccept = applied.filter(job => job.status === "Accepted").length;

   const ApplyJob = async (jobId, studentId) => {
    const res = await axios.post('http://localhost:5000/placement/student/jobs', { jobId, studentId });
    toast.success(res.data.message);
  }

  useEffect(() => {

    const fetchStudent = async () => {
      try {
        const student = JSON.parse(localStorage.getItem("student"));

        const res = await axios.get(`http://localhost:5000/placement/user/${student.id}`);
        const job = await axios.get('http://localhost:5000/placement/placement-officer/jobs');
        const appliedLen = await axios.get(`http://localhost:5000/placement/applied-jobs/${student.id}`);
        setApplied(appliedLen.data.applications);
        setJobData(job.data.data);
        setData(res.data);
      } catch (err) {
        console.log(err);
      }
    }
    fetchStudent();
    
  }, [])
  return (
    
     
    <div className='dashboard-profile ml-90 mt-1'>
      <ToastContainer/>
      <motion.div
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
      <div className='m-2 p-1 bg-[white] rounded flex justify-between items-center shadow-sm'>
        <div>
          <p className='text-xl font-semibold '>Welcome back <b className='text-2xl'>{data.firstName}</b> ({data.class})</p>
        </div>

        <div>
          <button onClick={() => {
            gotohome();
          }} className='home-btn'><i class="fa-solid fa-house"></i> Home</button>
        </div>


      </div>

      <div className='flex p-4 gap-4'>
        <div className='applied-job p-2 font-semibold shadow-sm rounded'>
          Total Applied Jobs : {applied.length}
        </div>
        <div className='accepted p-2 font-semibold shadow-sm rounded'>
          Total Accepted Jobs : {jobAccept}
        </div>
      </div>

      <div className='jobs p-3'>
        <h4>Available Jobs</h4>
        {jobData.length == 0 ? <p className=' font-bold text-center'>No Job Available.</p> :
          jobData.length > 0 && jobData.length < 2 ?
            <>
              <div className='job-details rounded shadow-sm mb-4'>
                <h5>Comapny Name : {jobData[0]?.companyName} <span>{jobData[0]?.jobLevel}</span> <span>{jobData[0]?.jobType}</span> <span> <i class="fa-solid fa-location-dot"></i> {jobData[0]?.jobLocation}</span></h5>
                <div className='flex flex-row justify-between'>
                  <div>
                    <p><b className='text-[15px]'>Role : </b>{jobData[0]?.jobRole} <br></br>
                      <b className='text-[15px]'>Package : </b> {jobData[0]?.package}<br></br>
                      <b className='text-[15px]'>Required Skills : </b>{jobData[0]?.jobType} <br></br>
                      <b className='text-[15px]'>Description : </b>{jobData[0]?.jobDescription}<br></br>
                      <b className='text-[15px]'>Responsibility : </b>{jobData[0]?.jobResponsibility}
                    </p>
                  </div>
                  <div className='flex flex-col justify-end'>
                    <button className='apply-btn'
                    onClick={() =>{console.log('clicked')
                      ApplyJob(jobData[0]?._id, data._id)
                    }}>Apply Now</button>
                  </div>
                </div>
              </div>
            </>
            :
            <>
              <div className='job-details rounded shadow-sm mb-4'>
                <h5>Comapny Name : {jobData[0]?.companyName} <span>{jobData[0]?.jobLevel}</span> <span>{jobData[0]?.jobType}</span> <span> <i class="fa-solid fa-location-dot"></i> {jobData[0]?.jobLocation}</span></h5>
                <div className='flex flex-row justify-between'>
                  <div>
                    <p><b className='text-[15px]'>Role : </b>{jobData[0]?.jobRole} <br></br>
                      <b className='text-[15px]'>Package : </b> {jobData[0]?.package}<br></br>
                      <b className='text-[15px]'>Required Skills : </b>{jobData[0]?.jobType} <br></br>
                      <b className='text-[15px]'>Description : </b>{jobData[0]?.jobDescription}<br></br>
                      <b className='text-[15px]'>Responsibility : </b>{jobData[0]?.jobResponsibility}
                    </p>
                  </div>
                  <div className='flex flex-col justify-end'>
                    <button className='apply-btn'
                    onClick={() =>{console.log('clicked')
                      ApplyJob(jobData[0]?._id, data._id)
                    }}
                    >Apply Now</button>
                  </div>
                </div>
              </div>
              <div className='job-details rounded shadow-sm'>
                <h5>Comapny Name : {jobData[1]?.companyName} <span>{jobData[1]?.jobLevel}</span> <span>{jobData[1]?.jobType}</span> <span> <i class="fa-solid fa-location-dot"></i> {jobData[1]?.jobLocation}</span></h5>
                <div className='flex flex-row justify-between'>
                  <div>
                    <p><b className='text-[15px]'>Role : </b>{jobData[1]?.jobRole} <br></br>
                      <b className='text-[15px]'>Package : </b> {jobData[1]?.package}<br></br>
                      <b className='text-[15px]'>Required Skills : </b>{jobData[1]?.jobType} <br></br>
                      <b className='text-[15px]'>Description : </b>{jobData[1]?.jobDescription}<br></br>
                      <b className='text-[15px]'>Responsibility : </b>{jobData[1]?.jobResponsibility}
                    </p>
                  </div>
                  <div className='flex flex-col justify-end'>
                    <button className='apply-btn'
                    onClick={() =>{console.log('clicked')
                      ApplyJob(jobData[0]?._id, data._id)
                    }}
                    >Apply Now</button>
                  </div>
                </div>

              </div>
            

              <Link to='/login/student/jobs' className='more-job-btn flex items-center gap-2'>View more <i class="fa-solid fa-arrow-right"></i></Link>
        
        </>
        }

            </div>
             </motion.div>
      </div>
     
      )
}
