import React from 'react';
import { useState, useEffect } from 'react'

function App() {
  const [product, setProduct] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [categories, setCategories] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState([]);
  useEffect(() => {
    const fetchFunction = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");
        if (!response.ok) {
          throw new Error("Failed to fetch products!!")
        }
        const data = await response.json();
        console.log(data);
        setProduct(data.products);
      } catch (error) {
        console.log(error);
      }

    }
    fetchFunction();
  }, [])
  const removeProductHandler = (id) => {
    setSelectedProduct((prev) => prev.filter((item) => item.id !== id))
  }
  const categoriesArray = ["all", ...new Set(product.map((item) => item.category))];
  const filteredProduct = product.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchText.toLowerCase());
    const matchesCategory = categories === "all" || item.category === categories;
    return matchesCategory && matchesSearch
  });
  const compareProductHandler = (item) => {
    setSelectedProduct((prev) => {
      const alreadySelected = prev.some((product) => product.id === item.id);
      if (alreadySelected) return prev;
      if (prev.length >= 2) return prev;
      return [...prev, item];

    })
  }
  return (
    <>
      <h1>Product Listing App
      </h1>
      <input type="text" placeholder="Search your product" value={searchText} onChange={(e) => setSearchText(e.target.value)} />
      <select value={categories} onChange={(e) => setCategories(e.target.value)}>
        {categoriesArray.map((category) => <option key={category} value={category}>{category}</option>)}
      </select>
      <ul>
        {filteredProduct.map((item) => <li key={item.id}>
          <img src={item.thumbnail} alt={item.title} width="100" />
          <p>{item.title}</p>
          <p>{item.price}</p>
          <button onClick={() => compareProductHandler(item)}>Compare Product</button>
          {selectedProduct.some((product) => product.id === item.id) && (
            <button onClick={() => removeProductHandler(item.id)}>
              Remove Item
            </button>
          )}
        </li>)}

      </ul>
      <h2>Selected Products for Comparison</h2>
      {selectedProduct.length === 2 && (
        <table border="1" cellPadding="10">
          <thead><tr>
            <th>Feature</th>
            {selectedProduct.map((item) => <th key={item.id}>{item.title}</th>)}</tr>
          </thead>
          <tbody>
            <tr><td>
              Price</td>{
                selectedProduct.map((item) => <td key={item.id}>{item.price}</td>)
              }
            </tr>
            <tr><td>
              Category</td>{
                selectedProduct.map((item) => <td key={item.id}>{item.category}</td>)
              }
            </tr>
            <tr><td>
              Ratings</td>{
                selectedProduct.map((item) => <td key={item.id}>{item.rating}</td>)
              }
            </tr>
            <tr><td>
              Brand</td>{
                selectedProduct.map((item) => <td key={item.id}>{item.brand || "N/A"}</td>)
              }
            </tr>
          </tbody>
        </table>
      )}

    </>
  )
}

export default App
