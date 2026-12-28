import React from 'react';
import { useState, useEffect } from 'react'

function App() {
  const [searchText, setSearchText] = useState("");
  const [foods, setFoods] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const searchedFood = foods.filter((food) => food.name.toLowerCase().includes(searchText.trim().toLowerCase()))
  const addToCartHandler = (food) => {
    setCartItems((item) => {
      const alreadyAdded = item.some((item) => food.id === item.id);
      if (alreadyAdded) return item;
      return [...item, { ...food, quantity: 1 }]
    })

  }

  const updateQuantityHandler = (id, change) => {
    setCartItems((prev) => {
     return prev.map((item) => {
        if (item.id === id) {
          return {
            ...item, quantity: change === "+" ? item.quantity + 1 : item.quantity - 1
          }
        }
        return item
      }).filter((item) => item.quantity > 0)
    })
  }
  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const response = await fetch("https://dummyjson.com/recipes");
        if (!response.ok) {
          throw new Error("Facing error while fetching data")
        }
        const data = await response.json();
        console.log(data);
        setFoods(data.recipes);
      }
      catch (err) {
        console.log(err);
      }

    }
    fetchFoods();
  }, [])

  return (
    <><h1>Food Order App</h1>
      <input type="text" value={searchText} onChange={(e) => setSearchText(e.target.value)} placeholder="Search your food" />
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "20px",
        padding: "20px"
      }}>
        {searchedFood.map((food) => <div key={food.id}><img src={food.image} alt={food.name} width="100" /><p>{food.name}</p>
          <button onClick={() => addToCartHandler(food)}>Add to Cart</button></div>)}

      </div>
      <h2>Cart Items ({cartItems.length})</h2>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "20px",
        padding: "20px"
      }}>
        {cartItems.map((cartItem) => <div key={cartItem.id}><img src={cartItem.image} alt={cartItem.name} width="100" /><p>{cartItem.name}</p>
          <button onClick={() => updateQuantityHandler(cartItem.id, "-")}>-</button>
          {cartItem.quantity}
          <button onClick={() => updateQuantityHandler(cartItem.id, "+")}>+</button>

        </div>)}
      </div>
    </>
  )
}

export default App
