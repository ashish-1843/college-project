import axios from 'axios';
import React, { useEffect, useState } from 'react';
import '../CSS/alljobs.css';
import { toast, ToastContainer } from 'react-toastify';
import Swal from "sweetalert2";
import SearchBar from './SearchBar';
import { motion } from "framer-motion";

export default function AllJobs() {

  const [jobData, setJobData] = useState(JSON.parse(localStorage.getItem("jobs")) || []);
  const [search, setSearch] = useState("");

  const fetchData = async () => {
    try {
      const res = await axios.get('http://localhost:5000/placement/placement-officer/jobs');
      setJobData(res.data.data);
      localStorage.setItem("jobs", JSON.stringify(res.data.data));
    } catch (err) {
      console.log(err);
    }
  }

  const filteredJobs = jobData.filter((job) =>
    job.companyName?.toLowerCase().includes(search.toLowerCase()) ||
    job.jobRole?.toLowerCase().includes(search.toLowerCase()) ||
    job.jobLocation?.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    fetchData();
  }, []);

  return (

    <div className='ml-80 mt-2 p-4'>
      <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
      <div className='w-full'>
        <SearchBar search={search} setSearch={setSearch} />
      </div>
      <div className='flex flex-wrap gap-5'>
      {filteredJobs?.length > 0 ? (
        filteredJobs.map((job) => (
          <JobCard
            key={job._id}
            job={job}
            fetchData={fetchData}
            setJobData={setJobData}
          />
        ))
      ) : (
        <p>No jobs found</p>
      )}
      </div>
      </motion.div>
    </div>
  );
}

export function JobCard({ job, fetchData, setJobData }) {
  const deletejob = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this post!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`http://localhost:5000/placement/placement-officer/jobs/${id}`);
        setJobData(prev => {
          const updated = prev.filter(job => job._id !== id);
          localStorage.setItem("jobs", JSON.stringify(updated));
          return updated;
        });

        await Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success"
        });

        fetchData(); // refresh after delete
      } catch (error) {
        console.error(error);
        Swal.fire({
          title: "Error!",
          text: "Failed to delete job.",
          icon: "error"
        });
      }
    }
  };


  return (
    <div className='job-container w-80 p-4 shadow-lg rounded flex flex-col justify-between'>
      <ToastContainer />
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
          <button className='delete-btn'
            onClick={() => deletejob(job._id)}
          >Delete</button>
        </div>

      </div>

    </div>

  )
}

