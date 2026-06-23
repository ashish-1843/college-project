import axios from "axios";
import { motion } from "framer-motion";
import { useState } from "react";
import { toast } from "react-toastify";

export default function NewInterviewQue() {

  const [questionData, setQuestionData] = useState({
    companyName: "", 
    question: "", 
    type: "", 
    year: ""
  });

  const handleChange = (e) => {
    setQuestionData({
      ...questionData, [e.target.name]: e.target.value
    });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post('http://localhost:5000/placement/interview-question', questionData);
      toast.success("Uploaded successfully");
      console.log(res);
    }
    catch (err) {
      toast.error("Something went wrong");
    }

    setQuestionData({
      companyName: "",
      question: "",
      type: "",
      year: ""
    });
  }


  return (
    <div className='p-4 w-[600px] mt-30 ml-140 shadow-lg rounded bg-[#edf2fb]'>
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <form method='POST' className='w-[500px]' onSubmit={handleSubmit} autoComplete='off'>
          <h2>Create New Interview Questions.</h2>
          <hr></hr>
          <div className='flex flex-col'>
            <label htmlFor='companyName'>Company Name</label>
            <input type='text' name='companyName' placeholder='Enter Comapny Name' onChange={handleChange} value={questionData.companyName} />
          </div>
          
          <div className='flex flex-col gap-2 mt-4'>
            <label htmlFor='jobRole'>Question Name</label>
            <input type='text' name='question' placeholder='Enter question' onChange={handleChange} value={questionData.question} />
          </div>
          
          <div className="flex mt-4 gap-4">
            <div className='flex gap-2 items-center w-screen'>
              <label htmlFor='level'>Asked Year</label>
              <input type='text' name='year' placeholder='eg. 2026' onChange={handleChange} value={questionData.year} />
            </div>

          <div className='flex mt-3 '>

            <div className='flex gap-2 items-center'>
              <label htmlFor='roundType'>Round Type</label>
              <select name='type' className='question-select' onChange={handleChange} value={questionData.type}>
                <option value='' disabled selected hidden >Choose type</option>
                <option value='Aptitude'>Aptitude</option>
                <option value='Technical'>Technical</option>
                <option value='HR'>HR</option>
                <option value='MR'>MR</option>
              </select>
            </div>
          </div>
          </div>


          <div className='text-center'>
            <button type='submit' className='create-btn'>Create <i class="fa-solid fa-pen"></i></button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}
