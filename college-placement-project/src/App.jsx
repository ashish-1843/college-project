import { useState } from 'react'
import './App.css'
import Home from './components/Home'
import Login from './pages/Login'
import "@fontsource/roboto";
import { Route, Routes } from 'react-router-dom';
import Register from './pages/Register';
import Profile from './pages/Profile';
import AppliedJobs from './components/AppliedJobs';
import ProfileRightSide from './components/ProfileRightSide';
import StudentUpdateForm from './components/StudentUpdateForm';
import Jobs from './components/Jobs';
import OfficerProfile from './pages/OfficerProfile';
import OfficerRightSide from './components/OfficerRightSide';
import OfficerUpdateForm from './components/OfficerUpdateForm';
import NewJobForm from './components/NewJobForm';
import StudentApplications from './components/StudentApplications';
import AllJobs from './components/AllJobs';
import CodingQuestions from './components/CodingQuestions';
import InterviewQuestions from './components/InterviewQuestions';
import Admin from './pages/Admin';
import AdminRightSide from './components/AdminRightSide';
import AllStudents from './components/AllStudents';
import AllOfficers from './components/AllOfficers';
import NewCodingQue from './components/NewCodingQue';
import NewInterviewQue from './components/NewInterviewQue';

function App() {

  return (
    <>
      <Routes>
        
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/login/student' element={<Profile />}>
          <Route index element={<ProfileRightSide/>}/>
          <Route path='profile' element={<StudentUpdateForm/>}/>
          <Route path='applied-jobs' element={<AppliedJobs/>}/>
          <Route path='jobs' element={<Jobs/>}/>
          <Route path='coding-questions' element={<CodingQuestions/>}/>
          <Route path='interview-questions' element={<InterviewQuestions/>}/>
        </Route>

        <Route path='/login/placement-officer' element={<OfficerProfile/>}>
          <Route index element={<OfficerRightSide/>}/>
          <Route path='profile' element={<OfficerUpdateForm/>}/>
          <Route path='create-jobs' element={<NewJobForm/>}/>
          <Route path='applications' element={<StudentApplications/>}/>
          <Route path='jobs' element={<AllJobs/>}/>
        </Route>

        <Route path='/login/admin' element={<Admin/>}>
          <Route index element={<AdminRightSide/>}/>
          <Route path='students' element={<AllStudents/>}/>
          <Route path='placement-officers' element={<AllOfficers/>}/>
          <Route path='create-coding-questions' element={<NewCodingQue/>}/>
          <Route path='create-interview-questions' element={<NewInterviewQue/>}/>
        </Route>

      </Routes>
    </>
  )
}

export default App
