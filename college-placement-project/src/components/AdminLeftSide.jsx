import React, { useEffect, useState } from 'react'
import { Navbar, ToastContainer, Offcanvas } from 'react-bootstrap';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';


export default function AdminLeftSide() {
  const navigate = useNavigate();
  const location = useLocation();
  const [data, setData] = useState([]);

  const navtoHome = () => {
    toast.success("Log out successfully")
    setTimeout(() => {
      navigate('/');
    }, 1000);
  }

  useEffect(() => {

    const fetchStudent = async () => {
      try {
        const admin = JSON.parse(localStorage.getItem("Admin"));

        // console.log(admin);
        setData(admin);
      } catch (err) {
        console.log(err);
      }
    }
    fetchStudent();

  }, [])
  return (
    <>
      <ToastContainer />
      <div className='h-[100vh] w-[250px] fixed'>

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
                <h6>Email : {data.email}</h6>
                
                <hr></hr>

                <div className='profile-buttons'>
                  <Link to='/login/admin' className={location.pathname === "/login/admin" ? "active-link" : "menu-links"}><i class="fa-solid fa-grip"></i> Dashboard</Link>
                  <Link to='/login/admin/students' className={location.pathname === "/login/admin/students" ? "active-link" : "menu-links"} ><i class="fa-solid fa-clipboard-check"></i> Students</Link>
                  <Link to='/login/admin/placement-officers' className={location.pathname === "/login/admin/placement-officers" ? "active-link" : "menu-links"}><i class="fas fa-laptop-code"></i> Placement Officer</Link>
                  <Link to='/login/admin/create-coding-questions' className={location.pathname === "/login/admin/create-coding-questions" ? "active-link" : "menu-links"}><i class="fas fa-circle-question"></i> Coding Questions</Link>
                  <Link to='/login/admin/create-interview-questions' className={location.pathname === "/login/admin/create-interview-questions" ? "active-link" : "menu-links"}><i class="fas fa-circle-question"></i> Interview Questions</Link>
                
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
