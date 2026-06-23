import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Swal from "sweetalert2";
import { motion } from "framer-motion";

export default function AllStudents() {
    const [students, setStudents] = useState([]);

    const fetchData = async() =>{

        const res = await axios.get('http://localhost:5000/placement/admin/students');
        setStudents(res.data.student);
    }

    useEffect(() =>{
        fetchData();
    },[]);

    const deleteStudent = async(id) =>{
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
        await axios.delete(`http://localhost:5000/placement/admin/students/${id}`);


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
    }


  return (
    <><motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}>
    <div className='ml-90 mt-10 flex flex-wrap gap-4'>
        
      {students.map((s) =>{
        return(
             <div className='job-container w-80 p-4 shadow-lg rounded flex flex-col justify-between'>
      
      <div className='flex gap-2 items-center'>
        <h3 className='text-[8px] font-semibold'> {s.firstName} {s.middleName} {s.lastName}</h3>
      </div>


      <div className='flex gap-2'>
        <span className='tag'>{s.phone}</span>
        <span className='tag'>{s.email}</span>
      </div>

      <div className='mt-5'>
        <p>Department : {s.department}</p>
        <h6 className='text-bold'>Class : {s.class}</h6>
      </div>

      <hr></hr>

      <div className='flex justify-between items-end'>
        <div>
          <p>Backlog : {s.backlog}</p>
          <span className='location'>CGPA : {s.cgpa}</span>
        </div>
        <div>
          <button className='delete-btn'
            onClick={() =>{
                deleteStudent(s._id);
            }}
          >Delete</button>
        </div>

      </div>

    </div>
        )
      })}
        
       
    </div>
     </motion.div>
    </>
  )
}
