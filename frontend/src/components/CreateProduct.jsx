
import axios from 'axios';
import { useState } from 'react'

function CreateProduct({handelClose}) {

       const [name,setName]=useState("");
    const [brand,setBrand] =useState(null);
    const [stock,setStock]=useState(0);
    const [sale_price,setSalePrice]=useState(0);
    const [purchase_price,setPurchasePrice]=useState(0);
    const [size,setSize]=useState("");
    const [sku,setSku]=useState("");
    const [expiryDate,setExpiryDate]=useState(null);
    
    const token = localStorage.getItem("token")

  const createProduct =  async () => {
const productInfo = {
    name,
    brand,
    stock,
    sale_price,
    purchase_price,
    size,
    sku,
    expiryDate
}
try{
const reposnse = await axios.post("http://localhost:3000/api/products",productInfo,{
    headers :{
        Authorization : `Bearer ${token}`
    },
})
if(reposnse.data.success){
  handelClose()
  console.log(reposnse.data.message)
}
}catch(error){
    console.log(error)
}
}

  return (
    <div>
        <form onSubmit={createProduct}>
      <label>Product Name</label>
<input 
  type="text"
  name="name"
  onChange={(e) => setName(e.target.value)}
  placeholder="Enter product name"
  required
/>

<label>Brand</label>
<input 
  type="text"
  name="brand"
  onChange={(e) => setBrand(e.target.value)}
  placeholder="Enter brand name"
/>

<label>Stock</label>
<input 
  type="number"
  name="stock"
  onChange={(e) => setStock(e.target.value)}
  placeholder="Enter stock quantity"
  required
/>

<label>Sale Price</label>
<input 
  type="number"
  name="sale_price"
  onChange={(e) => setSalePrice(e.target.value)}
  placeholder="Enter sale price"
  required
/>

<label>Purchase Price</label>
<input 
  type="number"
  name="purchase_price"
  onChange={(e) => setPurchasePrice(e.target.value)}
  placeholder="Enter purchase price"
/>

<label>Size</label>
<input 
  type="text"
  name="size"
  onChange={(e) => setSize(e.target.value)}
  placeholder="e.g. 500ml, 1kg"
/>

<label>Expiry Date</label>
<input 
  type="date"
  name="expiry_date"
  onChange={(e) => setExpiryDate(e.target.value)}
/>

<label>SKU</label>
<input 
  type="text"
  name="sku"
  onChange={(e) => setSku(e.target.value)}
  placeholder="Stock Keeping Unit"
/>

<button type="submit" >Save Product</button>
<button type='cancel' onClick={handelClose}>Cancel</button>
</form>
    </div>
  )
}

export default CreateProduct
