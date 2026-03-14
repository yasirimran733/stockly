import { Link } from "react-router-dom";
import React from 'react'

function Home() {
  return (
    <div>
      <button><Link to='/signup'>Signup</Link></button>
      <button><Link to='/login'>Login</Link></button>
    </div>
  )
}

export default Home
