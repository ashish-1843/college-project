import { useState } from 'react';
import axios from "axios";
import '../CSS/register.css';
import { Link, useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from "react-toastify";
import registerImg from '../images/register img.jpg';

export default function Register() {

    const [form, setForm] = useState({
        first: "", middle: "", last: "", email: "", phone: "", password: '', confirm: "", role: "",
        class: "", year: "", backlog: "", cgpa: '', urn: "", clgid: "", department:""
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    const handlesubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/placement/register", form);
            toast.success(res.data.message || "Regsiter Successfully.");
            setTimeout(() => {
                navigate('/login');
            }, 2000);

        }
        catch (err) {
            toast.error(err.response.data.message);
        }


    }

    return (
        <div className='container mt-10 register-div'>
            <ToastContainer />
            <div className='container-fluid flex gap-10'>

                <div className='register-form'>
                    <h4>Registration</h4>
                    <hr></hr>
                    <form className='mt-2' onSubmit={handlesubmit} method="POST" autoComplete='off'>
                        <div className='flex justify-between input-field'>
                            <div className='flex column flex-column'>
                                <label>First name</label>
                                <input type='text' name='firstName' placeholder='First' onChange={handleChange} />
                            </div>
                            <div className='flex column flex-column'>
                                <label>Middle name</label>
                                <input type='text' name='middleName' placeholder='Middle' onChange={handleChange} />
                            </div>
                            <div className='flex column flex-column'>
                                <label>Last name</label>
                                <input type='text' name='lastName' placeholder='Last' onChange={handleChange} />
                            </div>
                        </div>

                        <div className='flex gap-5 mt-3 input-field'>
                            <div>
                                <label>Enter Email</label>
                                <input type='email' name='email' placeholder='Enter your email' className='email' onChange={handleChange} />
                            </div>

                            <div>
                                <label>Phone No</label>
                                <input type='number' min="0" name='phone' placeholder='Phone Number' className='phone' onChange={handleChange} />
                            </div>
                        </div>

                        <div className='flex gap-12 mt-2 input-field'>
                            <div className=''>
                                <label>Password</label>
                                <input type='password' name='password' placeholder='Enter password' className='password' onChange={handleChange} />
                            </div>
                            <div className=''>
                                <label>Confirm Password</label>
                                <input type='password' name='confirm password' placeholder='Enter password' className='password' onChange={handleChange} />
                            </div>
                        </div>

                       <div className='flex mt-3 justify-between gap-5 input-field'>
                                    <div className='flex items-center flex-row w-full gap-1'>
                                        <label>Select Department </label>
                                        <select name='department' onChange={handleChange}>
                                            <option value='' disabled selected hidden> Choose department</option>
                                            <option value='Computer Science'>Computer Science</option>
                                            <option value='Commerce'>Commerce</option>
                                            <option value='Arts'>Arts</option>
                                        </select>
                                    </div>

                                    <div className='flex flex-row items-center w-full gap-2'>
                                        <label>Select Role </label>
                                        <select name='role' onChange={handleChange}>
                                            <option value='' disabled selected hidden>Choose role</option>
                                            <option value='Student'>Student</option>
                                            <option value='Placement Officer'>Placement Officer</option>
                                        </select>
                                    </div>
                                </div>

                        {form.role === "student" && (
                            <div className='about-role'>
                                
                                <div className='flex mt-3 justify-between gap-5 input-field'>
                                    <div className='flex items-center flex-row w-full gap-1'>
                                        <label>Select Class </label>
                                        <select name='class' onChange={handleChange}>
                                            <option value='' disabled selected hidden> Choose class</option>
                                            <option value='BCA'>BCA</option>
                                            <option value='BCS(CS)'>BCS(CS)</option>
                                            <option value='CDS'>CDS</option>
                                        </select>
                                    </div>

                                    <div className='flex flex-row items-center w-full gap-2'>
                                        <label>Select Year </label>
                                        <select name='year' onChange={handleChange}>
                                            <option value='' disabled selected hidden>Choose year</option>
                                            <option value='First Year'>First year</option>
                                            <option value='Second Year'>Second year</option>
                                            <option value='Third Year'>Third year</option>
                                            <option value='Fourt Year'>Fourt year</option>
                                        </select>
                                    </div>
                                </div>

                                <div className='flex mt-3 justify-between input-field'>
                                    <div className='flex items-center flex-row w-86 gap-2 backlog-input'>
                                        <label>Active backlog?</label>
                                        <input type='number' name='backlog' placeholder='In number' onChange={handleChange} />
                                    </div>
                                    <div className='flex items-center flex-row w-79 gap-3 backlog-input'>
                                        <label>CGPA</label>
                                        <input type='float' name='cgpa' placeholder='CGPA' onChange={handleChange} />
                                    </div>
                                </div>

                                <div className='flex justify-between mt-2 input-field'>
                                    <div className='flex flex-row gap-1 w-86 items-center resume-input'>
                                        <label >Upload Resume</label>
                                        <label for='resume' class="custom-file-btn w-full ">No file chosen</label>
                                        <input type="file" id="resume" hidden />
                                    </div>
                                    <div className='flex flex-row gap-3 items-center urn-input'>
                                        <label>URN No</label>
                                        <input type='number' name='urn' placeholder='URN no.' onChange={handleChange} />
                                    </div>
                                </div>

                            </div>
                        )}
                        {form.role === "placement officer" && (
                            <div className='mt-4 flex flex-col'>
                                <label>Enter College ID  </label>
                                <input className='phone' name='clgid' type='number' placeholder='Enter College Id ' onChange={handleChange} />
                            </div>
                        )}
                        <div className='text-center mt-4'>
                            <button type='submit'>Register <i class="fa-solid fa-user-plus"></i></button>
                        </div>
                        <p>Already have an account? <Link to='/login' className='login-link'>Log in</Link></p>
                    </form>
                </div>

                <div className='register-img'>
                    <img src={registerImg} />
                </div>
            </div>
        </div>
    )
}
