import React from 'react'
import { useState,useEffect } from 'react'
import axios from "axios"
import { Link } from 'react-router-dom';

function Dashboard() {
    const [storeName,setStoreName] = useState("");
   useEffect(()=>{
    const getUserInfo = async ()=>{
        try{
            const token = localStorage.getItem("token")
            const user = await axios.get("http://localhost:3000/api/user",{
                headers :{
                    authorization : `Bearer ${token}`,
                }
            })
            const {user_id,store_name} = user.data.data; 
            setStoreName(store_name);
        }catch(error){
            console.log(error);
        }
    } 
    getUserInfo();
   },[])
  return (
    <div>
      <h1>Welcome {storeName}!</h1>
      <button><Link to="/products">Products</Link></button>
    </div>
  )
}

export default Dashboard
