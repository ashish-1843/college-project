import React, { useEffect, useState } from 'react'
import axios from 'axios';

export default function AppliedJobs() {

  const [jobData, setJobData] = useState([]);


  const fetchJobData = async () => {
    const student = JSON.parse(localStorage.getItem("student"));
    const res = await axios.get(`http://localhost:5000/placement/student/applied-jobs/${student.id}`);
    setJobData(res.data.applications);
  }

  useEffect(() => {
    fetchJobData();
  }, [])



  return (
    <div className='mt-5 ml-100'>
      {jobData?.length > 0 ? (
        jobData.map((job) => {
          return (

            <Card job={job} />
          );
        })
      )
        : (
          <p>There are no jobs.</p>
        )
      }
    </div>

  );
}

export function Card({ job }) {
  const [data, setData] = useState([]);

  const fetchJobData = async () => {
    const res = await axios.get(`http://localhost:5000/placement/applied-jobs/${job.jobId}`);
    setData(res.data.data);
  }


  useEffect(() => {
    fetchJobData();
  }, []);

  return (

    <div className='job-container shadow-lg flex flex-col h-[200px] w-[1000px] mt-10 ml-10 p-4 rounded bg-[#]'>
      <div className='flex justify-between items-center'>
        <div>
          <div className='flex items-center gap-2'>
            <h4>{data.companyName}</h4><span>{data.jobLevel}</span><span>{data.jobLocation}</span>
          </div>

          <div>
            <p>{data.jobDescription}</p>
            <p>{data.jobResponsibility}</p>
          </div>

          <div>
            <p>Applied Date : {job.appliedDate.split("T")[0]}</p>
          </div>
        </div>

        <div>
          <span className='job-status'>{job.status}</span>
        </div>
      </div>

    </div>
  )
}
