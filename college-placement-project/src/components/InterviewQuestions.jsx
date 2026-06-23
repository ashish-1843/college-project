import React, { useEffect, useState } from 'react'
import SearchBar from './SearchBar'
import axios from 'axios';
import { motion } from "framer-motion";

export default function InterviewQuestions() {

    const [questions, setQuestions] = useState([]);
    const [selectedCompany, setSelectedCompany] = useState(null);

    const fetchData = async () => {
        const res = await axios.get('http://localhost:5000/placement/interview-questions');
        setQuestions(res.data.question);
    }

    const companies = [...new Set(questions.map(q => q.companyName))];

    useEffect(() => {
        fetchData();
    }, []);



    return (
        <div className='ml-100 mt-3 w-full'>
            <motion.div
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div>
                    <SearchBar />
                </div>

                <div className='quesstions'>
                    {!selectedCompany ? (
                        <div className='mt-5 flex flex-wrap gap-4'>
                            {companies.map((company, index) => (
                                <div key={index} className='p-4 border mb-3 rounded bg-[#edf2fb] w-90 shadow-sm'>
                                    <h2 className='font-semibold'>{company}</h2>

                                    <button
                                        onClick={() => setSelectedCompany(company)}
                                        className='show-applications'
                                    >
                                        See Questions
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <QuestionInfo
                            questions={questions}
                            company={selectedCompany}
                            goBack={() => setSelectedCompany(null)}
                        />
                    )}
                </div>
            </motion.div>
        </div>
    );
}


export function QuestionInfo({ questions, company, goBack }) {

    const [activeTab, setActiveTab] = useState("HR");
    const links = {
        HR: "https://youtu.be/1mHjMNZZvFo?si=f0XJfiWwqsRHDzt9",
        MR: "https://youtu.be/WSbN-0swDgM?si=KmykISTCAhsgiS87"
    };
    const filteredQuestions = questions.filter(
        q => q.companyName === company && q.type === activeTab
    );

    return (
        <div>
            <motion.div
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div>

                    <button
                        onClick={() => setActiveTab("HR")}
                        className={`px-4 py-2 rounded ${activeTab === "HR" ? "bg-[#1e293b] text-white" : "bg-gray-200"}`}
                    >
                        HR
                    </button>

                    <button
                        onClick={() => setActiveTab('MR')}
                        className={`px-4 py-2 rounded ${activeTab === "MR" ? "bg-[#1e293b] text-white" : "bg-gray-200"}`}
                    >
                        MR
                    </button>
                </div>

                <div className='mt-3'>
                    {filteredQuestions.length > 0 ? (
                        filteredQuestions.map((q, index) => (
                            <div key={index} className='p-3 border rounded w-250'>
                                <div className='flex justify-between'>
                                    <h6>Q.{index + 1} : {q.question}</h6> <span>asked in ({q.year})</span>
                                </div>

                            </div>
                        ))


                    ) : (
                        <p>No questions found</p>
                    )}

                    <div className='flex gap-2 mt-10'>
                        <p>HR Questions Prepration Video Link </p>
                        <a href={links[activeTab]} target="_blank">Click it</a>
                    </div>
                    <button
                        onClick={goBack}
                        className='mt-3 bg-gray-300 px-3 py-1 rounded'
                    >
                        ← Back
                    </button>

                </div>
            </motion.div>
        </div>
    )
}
