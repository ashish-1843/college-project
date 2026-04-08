import React from "react";

export default function SearchBar({ search, setSearch }) {

    
  return (
    <div className="flex justify-between mb-5 mr-10 bg-[#edf2fb] p-3 rounded" >
        <h3>Welcome back ajay sir</h3>
      <input
        type="text"
        placeholder="🔍 Search company..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className=" search-bar p-2  rounded w-[250px] "
      />
      <div>
          <button className='home-btn'><i class="fa-solid fa-house"></i> Home</button>
        </div>
    </div>
  );
}