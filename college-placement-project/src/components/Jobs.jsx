import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { toast, ToastContainer } from 'react-toastify';

export default function Jobs() {
  
  const [jobData, setJobData] = useState([]);
  const [data , setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const student = JSON.parse(localStorage.getItem("student"));
      setData(student);
      try {
        const res = await axios.get('http://localhost:5000/placement/placement-officer/jobs');
        console.log(res);
        setJobData(res.data.data);
      } catch (err) {
        console.log(err);
      }
    }
    fetchData();
  }, []);

  return (
    <div className='ml-100 mt-10 flex gap-5'>
      {jobData?.length > 0 ? (
        jobData.map((job) => {
          return (
            <JobCard job={job} student={data}/>
          )
        })
      ) : (
        <p>No jobs found</p>
      )}
    </div>
  );
}

export function JobCard({ job , student}) {


  const applyJob = async(jobId, studentId) => {
    const res = await axios.post('http://localhost:5000/placement/student/jobs', {jobId, studentId});
    toast.success(res.data.message);
  }

  return (
    <div className='bg-[#edf2fb] w-80 p-4 shadow-lg rounded flex flex-col justify-between job-container'>
      <ToastContainer/>
      <div className='flex gap-2 items-center'>
        <h3 className='text-[8px] font-semibold'> {job.companyName}</h3><span className='tag'>{job.createdDate.split("T")[0]}</span>
      </div>
      

      <div>
        <h4>{job.jobRole}</h4>
      </div>

      <div className='flex gap-2'>
        <span className='tag'>{job.jobLevel}</span>
        <span className='tag'>{job.jobType}</span>
      </div>

      <div className='mt-10'>
        <p>{job.jobDescription}</p>
        
        <h6>Skills : </h6><p>{job.requireSkills.join(", ")}</p>
        
        <h6 className='text-bold'>Responsibility : </h6><p>{job.jobResponsibility}</p>
      </div>

      <hr></hr>

      <div className='flex justify-between items-end'>
        <div>
        <h6>Package : {job.package}</h6> 
        <span className='location'><i class="fa-solid fa-location-dot"></i> {job.jobLocation}</span>
        </div>
        <div>
          <button className='text-[12px] apply-btn p-1'
          onClick={() =>{applyJob(job._id, student.id)}}
          >Apply Now</button>
        </div>
      </div>
        
    </div>
  )
}
