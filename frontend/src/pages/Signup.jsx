import React from 'react'
import { useState } from 'react'
import axios from "axios"
import { Link } from 'react-router-dom'
function Signup() {
    const [firstName,setFirstName] = useState("")
    const [lastName,setLastName] = useState("")
    const [storeName,setStoreName] = useState("")
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")

    const handleSubmit = async (e) =>{
        e.preventDefault();
        const userData = {
            first_name : firstName,
            last_name : lastName,
            store_name : storeName,
            email : email,
            password:password,
            role: "owner",
        }
        try
        {
            const response =await axios.post("http://127.0.0.1:3000/api/auth/signup",userData)
            const token =  response.data.token;
            localStorage.setItem("token",token);
            alert(response.data.message)
        }catch(error){
            console.log(error.response.data)
            console.log(error.response.status)
        }
    }
  return (
    <div>
        <h1>Sign Up for Stockly</h1>
      <form onSubmit={handleSubmit}>
        <label>First Name</label>
        <input type="text" onChange={(e) => setFirstName(e.target.value)} placeholder='Enter first name.. ' required/>
         <label>Last Name</label>
        <input type="text" onChange={(e) => setLastName(e.target.value)}  placeholder='Enter last name.. ' required/> 
        <label>Store Name</label>
        <input type="text" onChange={(e) => setStoreName(e.target.value)} placeholder='Enter store name.. ' required/>
         <label>Email</label>
        <input type="email" onChange={(e) => setEmail(e.target.value)} placeholder='Enter email .. ' required/>
         <label>Password </label>
        <input type="password" onChange={(e) => setPassword(e.target.value)} placeholder='Enter strong password.. ' required/>
        <input type="submit" value="signup"/>
      </form>
      <p>Already have an account?   <Link to='/login'>Login</Link>  </p>
    
    </div>
  )
}

export default Signup
