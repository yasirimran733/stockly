import React from 'react'
import { useState } from 'react'
import axios from "axios"
import { Link ,useNavigate} from 'react-router-dom'
function Login() {
    const navigate = useNavigate();
    const [role,setRole] = useState("")
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const [errorMessage,setMessage] = useState(null)

    const handleSubmit = async (e) =>{
        e.preventDefault();
        const userData = {
            email : email,
            password:password,
            role: role,
        }
        try{

            const response = await axios.post("http://127.0.0.1:3000/api/auth/login",userData)
            if(response.status === 200){
              localStorage.setItem("token",response.data.token);
              navigate('/dashboard')
            } 
            setMessage(response.data.message)
            console.log(response.data.message)
            } catch (error) {
        const message = error.response?.data?.message || 'Something went wrong'
        setMessage(message)
    }
    }
  return (
    <div>
        <h1>Welcome Back to Stockly</h1>
        {errorMessage && <p>{errorMessage}</p>}
      <form onSubmit={handleSubmit}>
         <label>Email</label>
        <input type="email" onChange={(e) => setEmail(e.target.value)} placeholder='Enter email .. ' required/>
         <label>Password </label>
        <input type="password" onChange={(e) => setPassword(e.target.value)} placeholder='Enter strong password.. ' required/>
        <label>Role </label>
        <input type="text" onChange={(e) => setRole(e.target.value)} placeholder='Enter Role.. ' required/>
        <input type="submit" value="Login"/>
      </form>
      <p>Don't have an account? <Link to='/signup'>Signup</Link> </p>
    </div>
  )
}

export default Login;
