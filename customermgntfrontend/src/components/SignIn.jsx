import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export const SignIn=()=>{
let navigate = useNavigate()

    const [customer, setCustomer] = useState({
        custEmailId: "",
        custPassword: ""
    })

    const {custEmailId,custPassword}=customer;

    const onInputChange=(e)=>{
        setCustomer({...customer,[e.target.name]:e.target.value})
    }

    const onSubmit=async(e)=>{

        e.preventDefault()

        const result= await axios.get(`http://localhost:9191/customers/signin/${custEmailId}/${custPassword}`)

        if(result.data)
        {
           navigate('/showall')
        }else{
            navigate('/')
        }
        

    }

    return (
  
        <div className="container">
          <div className="row">
             <div>
                <h1>CUSTOMER SIGN IN FORM</h1>
                <form onSubmit={(e)=>onSubmit(e)}>
                    <div className="mb-3">
                       Customer EmailId <input type="email" name="custEmailId" value={custEmailId} onChange={(e)=>onInputChange(e)} />
                    </div>
                    <div className="mb-3">
                       Customer Pasword <input type="text" name="custPassword" value={custPassword} onChange={(e)=>onInputChange(e)} />
                    </div>

                    <button className="btn btn-success">Sign In</button>
                    <Link to={'/signup'} className="btn btn-info m-2">Sign Up</Link>
                </form>
             </div>
          </div>
        </div>
       
    )

}