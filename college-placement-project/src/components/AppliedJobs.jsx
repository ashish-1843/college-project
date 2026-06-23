import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { motion } from "framer-motion";
import SearchBar from './SearchBar';

export default function AppliedJobs() {

  const [jobData, setJobData] = useState([]);
  const [search, setSearch] = useState("");

  const fetchJobData = async () => {
    const student = JSON.parse(localStorage.getItem("student"));
    const res = await axios.get(`http://localhost:5000/placement/applied-jobs/${student.id}`);
    setJobData(res.data.applications);
    console.log(res.data.applications)
  }

  const filteredJobs = jobData.filter((job) => {
    const company = job.jobId?.companyName || "";

    return (
      company.toLowerCase().includes(search.toLowerCase())
    );
  });

  useEffect(() => {
    fetchJobData();
  }, [])



  return (
    <div className='w-full'>
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className='ml-100 mt-3 '>
          <SearchBar search={search} setSearch={setSearch} />
        </div>
        <div className='mt-1 ml-90'>
          {filteredJobs?.length > 0 ? (
            filteredJobs.map((job) => {
              return <Card job={job} />;
            })
          ) : (
            <p>No jobs found</p>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export function Card({ job }) {

  return (

    <div className='job-container shadow-lg flex flex-col h-[250px] w-[1000px] mt-10 ml-10 p-4 rounded bg-[#]'>
      <div className='flex justify-between items-center'>
        <div>
          <div className='flex items-center gap-2'>
            <h4>{job.jobId.companyName}</h4><span>{job.jobId.jobLevel}</span><span>{job.jobId.jobLocation}</span>
          </div>
          <hr></hr>

          <div>
            <p>{job.jobId.jobRole}</p>
            <p>{job.jobId.jobDescription}</p>
            <p>{job.jobId.jobResponsibility}</p>
          </div>

          <div className='flex gap-1'>
            <p>Applied Date : </p>{job.appliedDate.split("T")[0]}
          </div>
        </div>

        <div>
          <span className={` px-4 py-2 rounded ${job.status === "Accepted" ? "bg-success text-white" : "bg-danger text-white"}`}>{job.status}</span>
        </div>
      </div>

    </div>
  )
}
