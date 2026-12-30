import React from 'react';
import { useState, useEffect } from 'react'

function App() {
  const [searchText, setSearchText] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  useEffect(() => {
    const controller = new AbortController();
    if (!searchText.trim()) { setSuggestions([]); return };
    const fetchFunction = async () => {

      try {
        const response = await fetch(`https://dummyjson.com/products/search?q=${encodeURIComponent(searchText)}`, { signal: controller.signal });
        if (!response.ok) throw new Error("Failed while fetching data!")
        const data = await response.json();
        setSuggestions(data.products);
      } catch (err) {
        if (err.name !== "AbortError")
          console.error(err);
      }

    }
    const timer = setTimeout(() => fetchFunction(), 500);
    return () => { clearTimeout(timer); controller.abort(); }

  }, [searchText])
  return (
    <><h1>Autocomplete</h1>
      <input type="text" onChange={(e) => setSearchText(e.target.value)} value={searchText} placeholder="Please search here!" />
      <ul>
        {suggestions.map((suggestion) => <li key={suggestion.id} onClick={() => setSearchText(suggestion.title)}>{suggestion.title}</li>)}
      </ul>
    </>
  )
}

export default App
