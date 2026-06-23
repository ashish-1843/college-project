import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";

export default function StudentList({ job, goBack }) {

  const [students, setStudents] = useState([]);
  const [disable, setDisable] = useState(false);

  const fecthData = async () => {
    const res = await axios.get(`http://localhost:5000/placement/applications/${job._id}`);

    setStudents(res.data);
    console.log(res.data);
    // console.log(res.data)
    // console.log(students);
  }

  useEffect(() => {
    fecthData();
  }, []);

  const acceptAPP = async (id) => {
    const data = {
      status: "Accepted"
    };

    const res = await axios.put(`http://localhost:5000/placement/applications/${id}`, data);
    toast.success(res.data.message);
    fecthData();
    setDisable(true);
  }

  const rejectApp = async (id) => {
    const data = {
      status: "Rejected"
    };

    const res = await axios.put(`http://localhost:5000/placement/applications/${id}`, data);
    toast.error("Rejected Successfully");
    fecthData();
    setDisable(true);
  }

  return (
    <div className="application-list">

      <ToastContainer />

      <h2 className="text-xl font-bold mb-3">
        {job.companyName} - Applications
      </h2>

      {students?.length > 0 ? (
        <table className="w-full border rounded">
          <thead>
            <tr className="bg-[#1e293b] text-[white]">
              <th className="border p-2">Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Phone</th>
              <th className="border p-2">Class</th>
              <th className="border p-2">Department</th>
              <th className="border p-2">CGPA</th>
              <th className="border p-2">Applied Date</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>

          <tbody className="">
            {students.map((s, i) => (
              <tr key={i}>
                <td className="border border-black p-2">{s.studentId.firstName} {s.studentId.middleName} {s.studentId.lastName}</td>
                <td className="border border-black p-2">{s.studentId.email}</td>
                <td className="border border-black p-2">{s.studentId.phone}</td>
                <td className="border border-black p-2">{s.studentId.class}</td>
                <td className="border border-black p-2">{s.studentId.department}</td>
                <td className="border border-black p-2">{s.studentId.cgpa}</td>
                <td className="border border-black p-2">{s.appliedDate.split("T")[0]}</td>
                <td className="border border-black p-2">{s.status}</td>
                <td className="border border-black p-2 flex gap-3">

                  <button className="accept-btn" disabled={s.status === "Accepted" || s.status === "Rejected"}
                    onClick={() => {
                      acceptAPP(s._id)
                    }}>Accept</button>
                  <button className="reject-btn" disabled={s.status === "Accepted" || s.status === "Rejected"}
                  onClick={() =>{
                    rejectApp(s._id);
                  }}
                  >Reject</button>

                </td>

              </tr>
            ))}
          </tbody>
        </table>

      ) : (
        <p>No students applied</p>
      )}
      <button onClick={goBack} className="mt-4 bg-gray-400 px-3 py-1 rounded">
        ⬅ Back
      </button>
    </div>
  );
}
