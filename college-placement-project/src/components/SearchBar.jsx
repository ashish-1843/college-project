import React from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";


export default function SearchBar({ search, setSearch }) {

  const navigate = useNavigate();
    const goHome = () =>{
      navigate('/');
      toast.success("Welcome to home page");
    }
  return (
    <div className="flex justify-between mb-5 mr-10 bg-[#edf2fb] p-3 rounded" >
      <ToastContainer/>
      <input
        type="text"
        placeholder="🔍 Search company..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className=" search-bar p-2  rounded w-[850px] "
      />
      <div>
          <button className='home-btn'
          onClick={() =>{
            goHome();
          }}
          ><i class="fa-solid fa-house"></i> Home</button>
        </div>
    </div>
  );
}