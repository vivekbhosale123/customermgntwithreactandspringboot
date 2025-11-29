import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const ShowAll=()=>{

    let navigate=useNavigate()

    const [customers,setCustomers]=useState([])

    useEffect(()=>{
        getAllCustomers()
    },[]);

    const getAllCustomers=async(e)=>{

        const result=await axios.get("http://localhost:9191/customers/findall")
     
        setCustomers(result.data);
    }

    return(
        <div className="container">
          <div className="row">
            <div>
              <table className="table table-striped">
                   <thead>
                       <tr>
                          <th>CUSTOMER ID</th>
                          <th>CUSTOMER NAME</th>
                          <th>CUSTOMER ADDRESS</th>
                          <th>CUSTOMER CONTACTNUMBER</th>
                          <th>CUSTOMER EMAILID</th>
                          <th>CUSTOMER PASSWORD</th>
                       </tr>
                   </thead>
                   <tbody>
                      {
                         customers.map((customer)=>(
                            <tr key={customer.custName}>
                                <td>{customer.custId}</td>
                                <td>{customer.custName}</td>
                                <td>{customer.custAddress}</td>
                                <td>{customer.custContactNumber}</td>
                                <td>{customer.custEmailId}</td>
                                <td>{customer.custPassword}</td>
                            </tr>
                         ))
                      }
                   </tbody>
              </table>
              </div>
          </div>
        </div>
    )

}