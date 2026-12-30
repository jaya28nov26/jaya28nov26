import React from 'react';
import { useState, useEffect } from 'react'

function App() {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  useEffect(() => {
    const controller=new AbortController();
    const skip = (currentPage - 1) * 10;
    const asyncFunction = async () => {
      try {
        const response = await fetch(`https://dummyjson.com/products?limit=10&skip=${skip}`, {signal:controller.signal});
        if(!response.ok){
          throw new Error("Failed to fetch data");
        }
        const data = await response.json();
        setProducts(data.products);
        setTotalProducts(data.total);
      } catch (err) {
        if(err.name!=="AbortError")
        console.error(err);
      }
    }
    asyncFunction();
    return ()=>controller.abort();
  }, [currentPage])

  const totalPages = Math.ceil(totalProducts/ 10);
  const pageNumber=Array.from({length:totalPages}, (_, index)=>index+1)
  console.log(totalPages);
  return (
    <><h1>Pagination</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)" }}>
        {products.map((item) => <div key={item.id}><p>{item.title}</p><p>{item.price}</p></div>)}
      </div>
      <button onClick={() => setCurrentPage((prev) => prev - 1)} disabled={currentPage === 1}>Previous</button>
      {pageNumber.map((number)=><button style={{backgroundColor:number===currentPage?"pink":"white"}} key={number} onClick={()=>setCurrentPage(number)}>{number}</button>)}
      <button onClick={() => setCurrentPage((prev) => prev + 1)} disabled={currentPage>=totalPages}>Next</button>
    </>
  )
}

export default App
