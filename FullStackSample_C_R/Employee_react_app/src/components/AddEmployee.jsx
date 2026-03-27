import React, { useState } from 'react'
import { baseApi } from './baseapi'
import axios from 'axios'
import { Link } from 'react-router-dom'

const AddEmployee = () => {

    let [employee, setEmployee] = useState({
        employeeName: "",
        salary: 0
    })

    let handleChange = (e) => {
        setEmployee(
            prev => ({ ...prev, [e.target.name]: e.target.value })
        )
    }

    let handleSubmit = async (e) => {
        try {
            e.preventDefault();
            let resp = await axios.post(baseApi, employee);
            alert(resp.data);
        } catch (error) {
            console.log(error);
        }
    }


    return (
        <div id='base' className='container d-flex justify-content-center align-items-center'>
            <div className="container h-75 position-relative w-75 rounded-3 gap-5 flex-column shadow d-flex justify-content-center align-items-center">
                <h1>Add Employee</h1>
                <form className='w-75 d-flex gap-4' onSubmit={(e) => handleSubmit(e)}>
                    <input onChange={(e) => handleChange(e)} type="text" name="employeeName" placeholder='Enter Employee Name' id='empName' className=' text-center form-control' />
                    <input onChange={(e) => handleChange(e)} type="text" name="salary" placeholder='Enter Salary' id='salary' className=' text-center form-control' />
                    <div className="col d-flex justify-content-center align-items-center gap-4">
                        <button type='submit' className="btn btn-primary">Add</button>
                        <button type='reset' className="btn btn-info">Reset</button>
                    </div>
                </form>
                <Link to={'/'}><button className="btn position-absolute btn-success " style={{ fontSize:'2rem',right: '10%', top: '10%' }}>View Employees</button></Link>
            </div>

        </div>
    )
}

export default AddEmployee
