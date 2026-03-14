import { Route,Routes,Link } from "react-router-dom"
import Signup from "./pages/Signup"
import Login from "./pages/Login"
import Home from "./pages/Home"
import Dashboard from "./pages/Dashboard"
import Products from "./pages/Products"
function App() {
  return (
    <>
     <Routes>
      <Route path="/" element={ <Home/>}></Route>
      <Route path="/signup" element={<Signup/>}></Route>
      <Route path="/login" element={<Login/>}></Route>
      <Route path="/dashboard" element={<Dashboard/>}></Route>
      <Route path="/products" element={<Products/>}></Route>
     </Routes>
    
    </>
  )
}

export default App
