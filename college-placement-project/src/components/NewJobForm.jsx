import { useState } from 'react';
import '../CSS/newjob.css';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { motion } from "framer-motion";

export default function NewJobForm() {

  const [jobData, setJobData] = useState({
    companyName: "",
    jobRole: "",
    jobLevel: "",
    jobLocation: "",
    jobType: "",
    package: "",
    jobDescription: "",
    requireSkills: "",
    jobResponsibility: ""
  });

  const handleChange = (e) => {
    setJobData({
      ...jobData, [e.target.name]: e.target.value
    });
  }


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      console.log(jobData);
      const finalData = {
        ...jobData, requireSkills: typeof jobData.requireSkills === "string"
          ? jobData.requireSkills.split(",").map(s => s.trim())
          : jobData.requireSkills
      };

      const res = await axios.post(`http://localhost:5000/placement/placement-officer/create-jobs`, finalData);
      toast.success(res.data.message);

    } catch (err) {
      toast.error(err.response.data.message);
    }
    setJobData({
      companyName: "",
      jobRole: "",
      jobLevel: "",
      jobLocation: "",
      jobType: "",
      package: "",
      jobDescription: "",
      requireSkills: "",
      jobResponsibility: ""
    })
  }



  return (
    <>
      <ToastContainer />
      <div className=' p-4 w-[70%] mt-5 ml-85 shadow-lg rounded new-job-container'>
        <motion.div
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
        <form method='POST' className='new-job' onSubmit={handleSubmit} autoComplete='off'>
          <h2>Create Job Opportunity.</h2>
          <hr></hr>
          <div className='flex flex-col'>
            <label htmlFor='companyName'>Company Name</label>
            <input type='text' name='companyName' placeholder='Enter Comapny Name' onChange={handleChange} value={jobData.companyName} />
          </div>

          <div className='flex mt-10 items-center'>
            <div className='flex gap-2 items-center w-screen'>
              <label htmlFor='jobRole'>Role</label>
              <input type='text' name='jobRole' placeholder='eg. softwear developer' onChange={handleChange} value={jobData.jobRole} />
            </div>
            <div className='flex gap-2 items-center w-screen'>
              <label htmlFor='level'>Level</label>
              <input type='text' name='jobLevel' placeholder='eg. senior, junior' onChange={handleChange} value={jobData.jobLevel} />
            </div>
          </div>

          <div className='flex mt-3 items-center'>
            <div className='flex gap-2 items-center w-screen'>
              <label htmlFor='jobLocation'>Location</label>
              <input type='text' name='jobLocation' placeholder='eg. Nashik' onChange={handleChange} value={jobData.jobLocation} />
            </div>
            <div className='flex gap-2 items-center w-screen'>
              <label htmlFor='jobType'>Type</label>
              <select name='jobType' onChange={handleChange} value={jobData.jobType}>
                <option value='' disabled selected hidden >Choose type</option>
                <option value='full-time'>Full-time</option>
                <option value='part-time'>Part-time</option>
                <option value='contract'>Contract</option>
                <option value='internship'>Internship</option>
              </select>
            </div>
            <div className='flex gap-2 items-center w-screen'>
              <label htmlFor='package'>Package</label>
              <input type='text' name='package' placeholder='eg. 200000' onChange={handleChange} value={jobData.package} />
            </div>
          </div>

          <div className='mt-5 flex flex-col'>
            <label htmlFor='jobDescription'>Job Description</label>
            <textarea rows={5} cols={10} name='jobDescription' placeholder='Specify the core mission and exceptions...' className='w-[60%]' onChange={handleChange} value={jobData.jobDescription} />
          </div>

          <div className='mt-5 flex gap-5'>
            <div className=' w-screen flex flex-col'>
              <label htmlFor='requireSkills'>Require Skills</label>
              <textarea rows={5} cols={10} name='requireSkills' placeholder='Skills, experience and education...' onChange={handleChange} value={jobData.requireSkills} />
            </div>
            <div className='w-screen flex flex-col'>
              <label htmlFor='jobResponsibility'>Key Responsibility</label>
              <textarea rows={5} cols={10} name='jobResponsibility' placeholder='Daily impace and deliverables...' onChange={handleChange} value={jobData.jobResponsibility} />
            </div>
          </div>

          <div className='text-center'>
            <button type='submit' className='create-btn'>Create <i class="fa-solid fa-pen"></i></button>
          </div>
        </form>
        </motion.div>
      </div>
    </>
  );
}
