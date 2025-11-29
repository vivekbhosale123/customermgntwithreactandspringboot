import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export const SignUp = () => {

    let navigate = useNavigate()

    const [customer, setCustomer] = useState({

        custName: "",
        custAddress: "",
        custContactNumber:"",
        custDOB: "",
        custEmailId: "",
        custPassword: ""
    })

    const {custName,custAddress,custContactNumber,custDOB,custEmailId,custPassword}=customer;

    const onInputChange=(e)=>{
        setCustomer({...customer,[e.target.name]:e.target.value})
    }

    const onSubmit=async(e)=>{

        e.preventDefault()

        await axios.post("http://localhost:9191/customers/signup",customer)

        navigate('/')

    }

    return (
  
        <div className="container">
          <div className="row">
             <div>
                <h1>CUSTOMER SIGN UP FORM</h1>
                <form onSubmit={(e)=>onSubmit(e)}>
                    <div className="mb-3">
                       Customer Name <input type="text" name="custName" value={custName} onChange={(e)=>onInputChange(e)} />
                    </div>
                    <div className="mb-3">
                       Customer Address <input type="text" name="custAddress" value={custAddress} onChange={(e)=>onInputChange(e)} />
                    </div>
                    <div className="mb-3">
                       Customer ContactNumber <input type="number" name="custContactNumber" value={custContactNumber} onChange={(e)=>onInputChange(e)} />
                    </div>
                    <div className="mb-3">
                       Customer DOB <input type="date" name="custDOB" value={custDOB} onChange={(e)=>onInputChange(e)} />
                    </div>
                    <div className="mb-3">
                       Customer EmailId <input type="email" name="custEmailId" value={custEmailId} onChange={(e)=>onInputChange(e)} />
                    </div>
                    <div className="mb-3">
                       Customer Pasword <input type="text" name="custPassword" value={custPassword} onChange={(e)=>onInputChange(e)} />
                    </div>

                    <button className="btn btn-success">Sign Up</button>
                    <Link to={'/'} className="btn btn-info m-2">Sign In</Link>
                </form>
             </div>
          </div>
        </div>
       
    )

}