import { useState, useEffect } from "react";
import Login from "./components/Login";
import "./styles/App.css";

function App() {
  const [logged, setLogged] = useState(false);
  const [name, setName] = useState("");
  const [items, setItems] = useState([]);

  const api = (url, method = "GET", body) => {
    const email = localStorage.getItem("email");

    return fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        "user-email": email
      },
      body: body ? JSON.stringify(body) : undefined
    }).then(res => res.json?.() || null);
  };

  const loadItems = () => {
    api("http://localhost:3001/items").then(setItems);
  };

  useEffect(() => {
    if (logged) loadItems();
  }, [logged]);

  const addItem = () => {
    if (!name) return;

    api("http://localhost:3001/items", "POST", { name })
      .then(() => {
        setName("");
        loadItems();
      });
  };

  const deleteItem = (id) => {
    api(`http://localhost:3001/items/${id}`, "DELETE")
      .then(loadItems);
  };

  const editItem = (item) => {
    const newName = prompt("Edit item:", item.name);
    if (!newName) return;

    api(`http://localhost:3001/items/${item.id}`, "PUT", {
      name: newName
    }).then(loadItems);
  };

  const toggleDone = (id) => {
    api(`http://localhost:3001/items/${id}`, "PUT")
      .then(loadItems);
  };

  if (!logged) {
    return <Login onLogin={() => setLogged(true)} />;
  }

  return (
    <div className="container">
      <h1 className="title">🛒 Shopping List</h1>

      <div className="inputBox">
        <input
          className="input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Add item..."
        />

        <button className="addBtn" onClick={addItem}>
          Add
        </button>
      </div>

      <ul>
        {items.map(item => (
          <li key={item.id} className="item">
            <span
              onClick={() => toggleDone(item.id)}
              style={{
                textDecoration: item.done ? "line-through" : "none",
                cursor: "pointer"
              }}
            >
              {item.name}
            </span>

            <div>
              <button onClick={() => editItem(item)}>Edit</button>
              <button onClick={() => deleteItem(item.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;