import { useState, useEffect } from "react";
import Login from "./Login";

function App() {
  const [logged, setLogged] = useState(false);
  const [name, setName] = useState("");
  const [items, setItems] = useState([]);

  
  const api = (url, method = "GET", body) => {
    return fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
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

    api("http://localhost:3001/items", "POST", { name }).then(() => {
      setName("");
      loadItems();
    });
  };


  const deleteItem = (id) => {
    api(`http://localhost:3001/items/${id}`, "DELETE").then(loadItems);
  };

  
  const editItem = (item) => {
    const newName = prompt("Edit item:", item.name);

    if (!newName) return;

    api(`http://localhost:3001/items/${item.id}`, "PUT", {
      name: newName
    }).then(loadItems);
  };

 
  const toggleDone = (id) => {
    api(`http://localhost:3001/items/${id}`, "PUT").then(loadItems);
  };


  if (!logged) {
    return <Login onLogin={() => setLogged(true)} />;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🛒 Shopping List</h1>

      <div style={styles.inputBox}>
        <input
          style={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Add item..."
        />

        <button style={styles.addBtn} onClick={addItem}>
          Add
        </button>
      </div>

      <ul style={styles.list}>
        {items.map(item => (
          <li key={item.id} style={styles.item}>
            <span
              onClick={() => toggleDone(item.id)}
              style={{
                ...styles.text,
                textDecoration: item.done ? "line-through" : "none",
                color: item.done ? "gray" : "black",
                cursor: "pointer"
              }}
            >
              {item.name}
            </span>

            <div>
              <button style={styles.editBtn} onClick={() => editItem(item)}>
                Edit
              </button>

              <button style={styles.deleteBtn} onClick={() => deleteItem(item.id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}


const styles = {
  container: {
    maxWidth: "420px",
    margin: "50px auto",
    padding: "25px",
    fontFamily: "Arial",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.1)"
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    color : "black"
  },
  inputBox: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px"
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ddd"
  },
  addBtn: {
    padding: "10px 14px",
    background: "#6366F1",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },
  list: {
    listStyle: "none",
    padding: 0
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px",
    marginBottom: "10px",
    background: "#f9fafb",
    borderRadius: "8px"
  },
  text: {
    fontSize: "15px"
  },
  editBtn: {
    marginRight: "5px",
    padding: "6px 10px",
    background: "#3B82F6",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },
  deleteBtn: {
    padding: "6px 10px",
    background: "#EF4444",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default App;