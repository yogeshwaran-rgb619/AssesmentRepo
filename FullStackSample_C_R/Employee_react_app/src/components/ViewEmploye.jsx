import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { baseApi } from './baseapi'
import { Link } from 'react-router-dom'

const ViewEmploye = () => {

    let [employees, setEmployees] = useState([])


    useEffect(() => {
        let loadApi = async () => {
            let resp = await axios.get(baseApi);
            setEmployees(resp.data);
        }
        loadApi()
    }, [])

    return (
        <div id='base' className='container d-flex justify-content-center align-items-center'>
            <div className="position-relative container h-75 w-75 rounded-3 gap-5 flex-column shadow d-flex justify-content-center align-items-center">
                <h1>Employee Details</h1>
                <table className='table table-bordered text-center table-dark table-hover'>
                    <thead className='table-active'>
                        <tr>
                            <th>S.No</th>
                            <th>Name</th>
                            <th>Id</th>
                            <th>Salary</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            employees.length == 0 ? <tr><td colSpan={4} className='text-danger h3'>Data Not Found</td></tr> : employees.map((e, i) => {
                                return <tr key={i}>
                                    <td>{i + 1}</td>
                                    <td>{e.employeeName}</td>
                                    <td>{e.employeeId}</td>
                                    <td>{e.salary}</td>
                                </tr>
                            })
                        }
                    </tbody>
                </table>
                <Link to={'/add'}><button className="btn-primary btn position-absolute" style={{fontSize:'1.3em', right: '5%', top: '5%' }}>Add</button></Link>
            </div>
        </div>
    )
}

export default ViewEmploye
