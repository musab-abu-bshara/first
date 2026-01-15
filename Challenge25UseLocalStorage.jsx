import { useState } from "react";

// Custom hook: useLocalStorage
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
}

// Demo component using the custom hook
export default function Challenge25UseLocalStorage() {
  const [theme, setTheme] = useLocalStorage("theme", "light");
  const [todos, setTodos] = useLocalStorage("todos", []);
  const [inputValue, setInputValue] = useState("");

  const addTodo = () => {
    if (inputValue.trim()) {
      setTodos([...todos, { id: Date.now(), text: inputValue }]);
      setInputValue("");
    }
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div
      style={{
        backgroundColor: theme === "dark" ? "#333" : "#fff",
        color: theme === "dark" ? "#fff" : "#000",
        padding: "20px",
        minHeight: "300px",
      }}
    >
      <h2>Custom Hook: useLocalStorage</h2>

      <div style={{ marginBottom: "20px" }}>
        <h3>Theme Persistence</h3>
        <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
          Toggle Theme (Current: {theme})
        </button>
      </div>

      <div>
        <h3>Todo List Persistence</h3>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add a todo..."
          style={{ marginRight: "10px" }}
        />
        <button onClick={addTodo}>Add</button>
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              {todo.text}
              <button
                onClick={() => deleteTodo(todo.id)}
                style={{ marginLeft: "10px" }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>

      <p style={{ fontSize: "12px", marginTop: "20px" }}>
        Data is persisted in localStorage. Refresh the page to see it persist!
      </p>
    </div>
  );
}
