import React, { useEffect, useState } from 'react'
import { Navbar, ToastContainer, Offcanvas } from 'react-bootstrap';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';


export default function ProfileLeftSide() {
  const navigate = useNavigate();
  const location = useLocation();
  const [data, setData] = useState([]);

  const navtoHome = () => {
    toast.success("Log out successfully")
    // localStorage.clear("Student");
    setTimeout(() => {
      navigate('/');
    }, 1000);
  }

  useEffect(() => {

    const fetchStudent = async () => {
      try {
        const student = JSON.parse(localStorage.getItem("student"));

        const res = await axios.get(`http://localhost:5000/placement/user/${student.id}`);

        console.log(res.data);
        setData(res.data);
      } catch (err) {
        console.log(err);
      }
    }
    fetchStudent();

  }, [])
  return (
    <>
      <ToastContainer />
      <div className='h-[100vh] fixed'>

        <Navbar bg='transperent' variant='dark' expand='lg' className='p-0 navbar' >
          <div className="flex items-center">
            <Navbar.Toggle aria-controls='offcanvasNavbar' />
          </div>

          <Navbar.Offcanvas
            id="offcanvasNavbar"
            aria-labelledby="offcanvasNavbarLabel"
            placement="start"   // 👈 LEFT SIDE
          >
            <Offcanvas.Header closeButton>
            </Offcanvas.Header>

            <Offcanvas.Body className='dashboard-menu flex flex-col justify-between p-2'>

              <div>
                <h4>College Placement</h4>
                <hr></hr>
                <h5>Name : <b>{data.firstName} {data.middleName} {data.lastName}</b></h5>
                <h6>Email : {data.email}</h6>
                <h6>College ID : {data.urn}</h6>
                <hr></hr>

                <div className='profile-buttons'>
                  <Link to='/login/student' className={location.pathname === "/login/student" ? "active-link" : "menu-links"}><i class="fa-solid fa-grip"></i> Dashboard</Link>
                  <Link to='/login/student/profile' className={location.pathname === "/login/student/profile" ? "active-link" : "menu-links"}><i class="fa-regular fa-address-card"></i> Profile</Link>

                  <Link to='/login/student/applied-jobs' className={location.pathname === "/login/student/applied-jobs" ? "active-link" : "menu-links"} ><i class="fa-solid fa-clipboard-check"></i> Applied Jobs</Link>
                  <Link to='/login/student/coding-questions' className={location.pathname === "/login/student/coding-questions" ? "active-link" : "menu-links"}><i class="fas fa-laptop-code"></i> Coding Questions</Link>
                  <Link to='/login/student/interview-questions' className={location.pathname === "/login/student/interview-questions" ? "active-link" : "menu-links"}><i class="fas fa-circle-question"></i> Interview Questions</Link>
                </div>
              </div>

              <div className='text-[red] font-semibold'>
                <button onClick={() => {
                  navtoHome();
                }}>Log out <i class="fa-solid fa-arrow-right-from-bracket"></i></button>
              </div>


            </Offcanvas.Body>
          </Navbar.Offcanvas>

        </Navbar>
      </div>
    </>
  )
}
