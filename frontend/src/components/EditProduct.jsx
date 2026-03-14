import axios from 'axios';
import { useState,useEffect } from 'react'

function EditProduct({handelClose,product,getProducts}) {

    const [name,setName]=useState(product.name || "N/A");
    const [brand,setBrand] =useState(product.brand || "N/A");
    const [stock,setStock]=useState(product.stock || 0);
    const [sale_price,setSalePrice]=useState(product.sale_price || 0);
    const [purchase_price,setPurchasePrice]=useState(product.purchase_price || 0);
    const [size,setSize]=useState(product.size || null);
    const [sku,setSku]=useState(product.sku || "0");
    const [expiryDate,setExpiryDate]=useState(product.expiryDate);
    const token = localStorage.getItem("token")

  const editProduct =  async (e) => {
    e.preventDefault();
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
const reposnse = await axios.put(`http://localhost:3000/api/products/${product.product_id}`,productInfo,{
    headers :{
        authorization : `Bearer ${token}`
    },
})
if(reposnse.data.success){
  handelClose()
  getProducts()
  console.log(reposnse.data.message)
}
}catch(error){
    console.log(error.reposnse?.data)
}
}

  return (
    <div>

        <form onSubmit={editProduct}>
      <label>Product Name</label>
<input 
  type="text"
  name="name"
  defaultValue={name}
  onChange={(e) => setName(e.target.value)}
  placeholder="Enter new product name"
  required
/>

<label>Brand</label>
<input 
  type="text"
  name="brand"
  defaultValue={brand}
  onChange={(e) => setBrand(e.target.value)}
  placeholder="Enter new brand name"
/>

<label>Stock</label>
<input 
  type="number"
  name="stock"
  defaultValue={stock}
  onChange={(e) => setStock(e.target.value)}
  placeholder="New stock quantity"
  required
/>

<label>Sale Price</label>
<input 
  type="number"
  name="sale_price"
  defaultValue={sale_price}
  onChange={(e) => setSalePrice(e.target.value)}
  placeholder="New sale price"
  required
/>

<label>Purchase Price</label>
<input 
  type="number"
  defaultValue={purchase_price}
  name="purchase_price"
  onChange={(e) => setPurchasePrice(e.target.value)}
  placeholder="New purchase price"
/>

<label>Size</label>
<input 
  type="text"
  name="size"
  defaultValue={size}
  onChange={(e) => setSize(e.target.value)}
  placeholder="e.g. 500ml, 1kg"
/>

<label>Expiry Date</label>
<input 
  type="date"
  name="expiry_date"
  defaultValue={expiryDate}
  onChange={(e) => setExpiryDate(e.target.value)}
/>

<label>SKU</label>
<input 
  type="text"
  name="sku"
  defaultValue={sku}
  onChange={(e) => setSku(e.target.value)}
  placeholder="New Stock Keeping Unit"
/>

<input type="submit" value="Edit Product" />
<button type='cancel' onClick={handelClose}>Cancel</button>
</form>
    </div>
  )
}

export default EditProduct
