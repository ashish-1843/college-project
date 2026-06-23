import React, { useEffect, useState } from 'react'
import '../CSS/studentUpdate.css';
import { toast, ToastContainer } from 'react-toastify';
import axios from 'axios';
import { motion } from "framer-motion";

export default function StudentUpdateForm() {
    const [isEditing, setIsEditing] = useState(false);
    const [updateUser, setUpdateUser] = useState({});

    useEffect(() => {

        const fetchStudent = async () => {
            try {
                const student = JSON.parse(localStorage.getItem("student"));

                const res = await axios.get(`http://localhost:5000/placement/user/${student.id}`);

                console.log(res.data);
                setUpdateUser(res.data);
            } catch (err) {
                console.log(err);
            }
        }
        fetchStudent();

    }, [])


    const handleChange = (e) => {
        setUpdateUser({ ...updateUser, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log(updateUser);

        try {
            await axios.put(`http://localhost:5000/placement/update/${updateUser._id}`, updateUser);
            toast.success("Update Successfully!");
            // setIsEditing(false);

        }
        catch (err) {
            toast.error(err.response.data.message);
        }
    }


    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <ToastContainer />
                <form className='mt-14 ml-130 shadow-lg edit-form' method="POST" autoComplete='off' onSubmit={handleSubmit} >
                    <h1>Your Profile</h1>
                    <hr></hr>
                    <div className='flex justify-between input-field'>
                        <div className='flex column flex-column'>
                            <label>First name</label>
                            <input type='text' name='firstName' onChange={handleChange} value={updateUser.firstName || ""} readOnly={!isEditing} />
                        </div>
                        <div className='flex column flex-column'>
                            <label>Middle name</label>
                            <input type='text' name='middleName' onChange={handleChange} value={updateUser.middleName} readOnly={!isEditing} />
                        </div>
                        <div className='flex column flex-column'>
                            <label>Last name</label>
                            <input type='text' name='lastName' onChange={handleChange} value={updateUser.lastName} readOnly={!isEditing} />
                        </div>
                    </div>

                    <div className='flex gap-10 mt-3 input-field'>
                        <div className='flex flex-col'>
                            <label>Enter Email</label>
                            <input type='email' name='email' className='email' onChange={handleChange} value={updateUser.email} readOnly={!isEditing} />
                        </div>

                        <div className='flex flex-col'>
                            <label>Phone No</label>
                            <input type='number' min="0" name='phone' className='phone' onChange={handleChange} value={updateUser.phone} readOnly={!isEditing} />
                        </div>
                    </div>

                    <div className='flex gap-10 mt-2'>
                        <div className='flex flex-col'>
                            <label for='role'>Role</label>
                            <input type='text' name='role' className='phone' onChange={handleChange} value={updateUser.role} readOnly={true} />
                        </div>
                        <div className='flex  flex-col'>
                            <label for='class'>Department</label>
                            <input type='text' name='department' className='phone' onChange={handleChange} value={updateUser.department} readOnly={!isEditing} />
                        </div>
                    </div>

                    <div className='flex gap-10 mt-2'>
                        <div className='flex flex-col'>
                            <label for='class'>Class</label>
                            <input type='text' name='class' className='phone' onChange={handleChange} value={updateUser.class} readOnly={!isEditing} />
                        </div>
                        <div className='flex  flex-col'>
                            <label for='year'>Year</label>
                            <input type='text' name='year' className='phone' onChange={handleChange} value={updateUser.year} readOnly={!isEditing} />
                        </div>
                    </div>

                    <div className='flex gap-10 mt-2'>
                        <div className='flex flex-col'>
                            <label for='backlog'>Active Backlog</label>
                            <input type='text' name='backlog' className='phone' onChange={handleChange} value={updateUser.backlog} readOnly={!isEditing} />
                        </div>
                        <div className='flex  flex-col'>
                            <label for='cgpa'>CGPA</label>
                            <input type='text' name='cgpa' className='phone' onChange={handleChange} value={updateUser.cgpa} readOnly={!isEditing} />
                        </div>
                    </div>

                    <div className='flex gap-10 mt-2'>
                        <div className='flex flex-col'>
                            <label for='urn'>URN NO</label>
                            <input type='text' name='urn' className='phone' onChange={handleChange} value={updateUser.urn} readOnly={true} />
                        </div>
                    </div>
                    {!isEditing ? (
                        <>
                            <button className='edit-btn' type="button" onClick={() => setIsEditing(true)}>
                                Edit
                            </button>

                        </>
                    ) : (
                        <>
                            <button className='edit-btn' type="submit" >
                                Save
                            </button>

                        </>
                    )}
                </form>
            </motion.div>

        </>
    )
}
