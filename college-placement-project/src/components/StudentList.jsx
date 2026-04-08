import axios from "axios";
import React, { useEffect, useState } from "react";

export default function StudentList({ job, goBack }) {

  const [students, setStudents] = useState([]);

  const fecthData = async() =>{
    const res = await axios.get(`http://localhost:5000/placement/applications/${job._id}`);
    
      setStudents(res.data);
      console.log(res.data)
      console.log(students);
  }

  useEffect(() => {
        fecthData();
  }, []);

  return (
    <div>

      <button onClick={goBack} className="mb-4 bg-gray-400 px-3 py-1 rounded">
        ⬅ Back
      </button>

      <h2 className="text-xl font-bold mb-3">
        {job.companyName} - Applications
      </h2>

      {students?.length > 0 ? (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Phone</th>
              <th className="border p-2">Class</th>
              <th className="border p-2">Department</th>
              <th className="border p-2">CGPA</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>

          <tbody className="border">
            {students.map((s, i) => (
              <tr key={i}>
                <td className="border p-2">{s.studentId.firstName} {s.studentId.middleName} {s.studentId.lastName}</td>
                <td className="border p-2">{s.studentId.email}</td>
                <td className="border p-2">{s.studentId.phone}</td>
                <td className="border p-2">{s.studentId.class}</td>
                <td className="border p-2">{s.studentId.department}</td>
                <td className="border p-2">{s.studentId.cgpa}</td>
                <td className="border p-2">{students[0].status}</td>
                <td className="border p-2"><button>Accept</button> <button>Reject</button></td>
                
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No students applied</p>
      )}

    </div>
  );
}
