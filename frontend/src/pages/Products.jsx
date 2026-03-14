import axios from "axios"
import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import FormModal from "../components/FormModal"
import Loading from "../components/Loading"
import CreateProduct from "../components/CreateProduct"
import EditProduct from "../components/EditProduct"

function Products() {

  const [products, setProducts] = useState([])
  const [modelType,setModalType] = useState(null);
  const [product,setProduct] = useState([])
  const token = localStorage.getItem("token")


   const getProducts = async () => {
    console.log('token:', token)
console.log('calling products API...')
        try{
            const response = await axios.get("http://localhost:3000/api/products", {
                headers: {
                    authorization: `Bearer ${token}`
                }
            })
            setProducts(response.data.data)
        }catch(error){
            console.log(error)
        }
    }

   const getProduct = async (productId)=>{
        try{

            const response = await axios.get(`http://localhost:3000/api/products/${productId}`,{
                headers:{
                    authorization:`Bearer ${token}`
                }
            })
            setProduct(response.data.data)
        }catch(error){
            console.log(error)
        }
    } 
  

  useEffect(() => {
    getProducts()
  }, [])

  const deleteProduct = async (e,id)=>{
    e.preventDefault();
    alert("Are you sure to delete.")
    try{
        const product = await axios.delete(`http://localhost:3000/api/products/${id}`,{
           headers: {
          authorization: `Bearer ${token}`
        }  
    })
    }catch(error){
        console.log(error)
    }
    getProducts()
  }

  const handleEdit = async (e,id) => {
    e.preventDefault();
    await getProduct(id)
    setModalType("edit");
  }
  
  return (
    <div>
      <h2>Products</h2>
      <button onClick={()=>setModalType("create")}>Add Product</button>
      
      {modelType && (<FormModal onClose={()=>setModalType(null)}>
        {modelType === 'create' && (<CreateProduct handelClose={()=>setModalType(null)}/>)}
        {modelType === 'edit' && (<EditProduct handelClose={()=>setModalType(null)} product={product} getProducts={getProducts}/>)}
      </FormModal> )}

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Brand</th>
            <th>Stock</th>
            <th>Sale Price</th>
            <th>Purchase Price</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p.product_id}>
              <td>{p.product_id}</td>
              <td>{p.name}</td>
              <td>{p.brand || "N/A"}</td>
              <td>{p.stock}</td>
              <td>{p.sale_price}</td>
              <td>{p.purchase_price || "N/A"}</td>
              <td>
              <button onClick={(e) => handleEdit(e,p.product_id)}>Edit</button>
              <button onClick={(e) => deleteProduct(e,p.product_id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
    </div>
  )
}

export default Products