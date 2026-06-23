import React, { useEffect, useState } from 'react'
import SearchBar from './SearchBar';
import StudentList from './StudentList';
import { motion } from "framer-motion";

export default function StudentApplications() {

  const [jobData, setJobData] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);

  const fecthJobdata = () => {
    const res = JSON.parse(localStorage.getItem("jobs"));
    setJobData(res);
  }

  useEffect(() => {
    fecthJobdata();
  }, []);

  const filteredJobs = jobData.filter((job) =>
    job.companyName?.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div className='mt-2 ml-80 p-3 w-full'>
       <motion.div
                                  initial={{ opacity: 0, y: -50 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ duration: 0.5 }}
                                >
    {selectedJob ? (
      <StudentList job={selectedJob} goBack={() => setSelectedJob(null)} />
    ) : (
      <>
        <SearchBar search={search} setSearch={setSearch} />

        <div className='flex gap-4 flex-wrap'>
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job, index) => (
              <ApplicationCard 
                key={index} 
                job={job} 
                onView={() => setSelectedJob(job)}  // 👈 pass function
              />
            ))
          ) : (
            <p>No company found</p>
          )}
        </div>
      </>
    )}
</motion.div>
  </div>
  )
}

export function ApplicationCard({ job, onView }) {

  return (
    <div className='w-[350px] p-2 bg-[#edf2fb] rounded shadow-sm job-container'>
     
      <div className='flex flex-col justify-between'>
        <div className='flex gap-2 items-center'>
        <h2>{job.companyName}</h2>
        <span className='job-span'>{job.jobLevel}</span><span className='job-span'>{job.jobLocation}</span>
        
        </div>
        <p className='font-semibold'>{job.jobRole}</p><hr></hr>
        <p>{job.jobDescription}</p>
      </div>

      <button className='show-applications' onClick={onView}>See Applications</button>

    </div>
  )
}
