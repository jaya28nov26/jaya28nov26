import React from 'react';
import { useState } from 'react'

function App() {
  const [inputText, setInputText] = useState("");
  const [listArray, setListArray] = useState([]);
  const addListHandler = () => {
    
    if (!inputText.trim()) return;
    setListArray((prev) => [...prev, {
      id: crypto.randomUUID(), text: inputText.trim(), completed: false
    }]);
    setInputText("");
  }
  const deleteListHandler = (id) => setListArray((prev) => {
    return prev.filter((list) => list.id !== id)
  })

  const toggleTaskHandler = (id) => {
    setListArray((prev) => {
     return prev.map((list) => list.id === id ? { ...list, completed: !list.completed } : list)
    })
  }
  return (
    <>
      <h1>To Do List</h1>
      <input type="text" value={inputText} placeholder="Enter your todo tasks" onChange={(e) => setInputText(e.target.value)} />
      <button onClick={addListHandler}>Add</button>
      <ul>
        {listArray.map((list) => {
          return <li key={list.id}>
            <input type="checkbox" checked={list.completed} onChange={(e) => toggleTaskHandler(list.id)} />
            <span style={{ textDecoration: list.completed ? "line-through" : "none" }}>{list.text}</span>
            <button onClick={() => deleteListHandler(list.id)}>Delete List Item</button>
          </li>
        })}
      </ul>
    </>
  )
}

export default App
