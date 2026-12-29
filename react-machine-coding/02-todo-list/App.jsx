import React from 'react';
import { useState } from 'react'

function App() {
  const [inputText, setInputText] = useState("");
  const [todoList, setTodoList] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");
  const addListHandler = () => {
    if (!inputText.trim()) return;
    const newList = { id: crypto.randomUUID(), text: inputText.trim(), isCompleted: false }
    setTodoList((prev) => [...prev, newList]);
    setInputText("");
  }
  const listRemoveHandler = (id) => {
    setTodoList((prev) => prev.filter((item) => item.id !== id))
    if (editingId === id) {
      setEditingId(null);
      setEditingText("");
    }
  }
  const checkListHandler = (id) => {
    setTodoList((prev) => prev.map((list) => list.id === id ? { ...list, isCompleted: !list.isCompleted } : list))
  }
  const editListHandler = (id) => {
    const selectedTask = todoList.find((item) => item.id === id);
    setEditingId(selectedTask.id);
    setEditingText(selectedTask.text);
  }
  const saveHandler = (id) => {
    if (!editingText.trim()) return;
    setTodoList((prev) => prev.map((item) => item.id === id ? { ...item, text: editingText.trim() } : item))
    setEditingId(null);
    setEditingText("");
  }
  return (
    <>
      <h1>To-Do List</h1>
      <input type="text" onChange={(e) => setInputText(e.target.value)} placeholder="Enter your list" value={inputText} />
      <button onClick={addListHandler}>Add</button>
      <div>
        {todoList.map((list) => <div key={list.id} style={{ textDecoration: list.isCompleted ? "line-through" : "none" }}>
          <input type="checkbox" onChange={() => checkListHandler(list.id)} checked={list.isCompleted} />
          {editingId === list.id ? <input type="text" onChange={(e) => setEditingText(e.target.value)} value={editingText} /> : <span>{list.text}</span>}

          <button onClick={() => listRemoveHandler(list.id)}>Delete</button>
          {editingId !== list.id && <button onClick={() => editListHandler(list.id)}>Edit</button>}
          {editingId === list.id && <button onClick={() => saveHandler(list.id)}>Save</button>}
        </div>)}
      </div>
    </>
  )
}

export default App
