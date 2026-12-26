import React from 'react';
import { useState, useEffect } from 'react'

function App() {
  const [product, setProduct] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [categories, setCategories]=useState("all");
  useEffect(() => {
    const fetchFunction = async () => {
      try{
      const response = await fetch("https://dummyjson.com/products");
      if(!response.ok){
        throw new Error("Failed to fetch products!!")
      }
      const data = await response.json();
      console.log(data);
      setProduct(data.products);
      }catch(error){
        console.log(error);
      }

    }
    fetchFunction();
  }, [])
  const categoriesArray=["all", ...new Set(product.map((item)=>item.category))];
  const filteredProduct = product.filter( (item) =>{
    const matchesSearch= item.title.toLowerCase().includes(searchText.toLowerCase());
    const matchesCategory= categories==="all" || item.category ===categories;
    return matchesCategory && matchesSearch});

  return (
    <>
      <h1>Product Listing App
      </h1>
      <input type="text" placeholder="Search your product" value={searchText} onChange={(e) => setSearchText(e.target.value)} />
      <select value={categories} onChange={(e)=>setCategories(e.target.value)}>
      {categoriesArray.map((category)=><option key={category} value={category}>{category}</option>)}
      </select>
      <ul>
        {filteredProduct.map((item) => <li key={item.id}>
          <img src={item.thumbnail} alt={item.title} width="100" />
          <p>{item.title}</p>
          <p>{item.price}</p></li>)}
      </ul>
    </>
  )
}

export default App
