import React, { useEffect, useState } from 'react'
import SearchBar from './SearchBar';
import StudentList from './StudentList';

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

    <div className='mt-4 ml-80 w-full'>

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

  </div>
  )
}

export function ApplicationCard({ job, onView }) {

  return (
    <div className='h-[200px] w-[350px] p-2 bg-[#edf2fb] rounded shadow-sm'>
      <div className='flex flex-col justify-between'>
        <h2>{job.companyName}</h2>
        <hr></hr>
        <p>{job.jobDescription}</p>
      </div>

      <button className='show-applications' onClick={onView}>See Applications</button>

    </div>
  )
}
