import React, { useEffect, useState } from "react";
import "./Event.css";

export default function TodoTask() {
  const [text, setText] = useState("");
  const [state, setState] = useState([]);

  useEffect(() => {
    const old = JSON.parse(localStorage.getItem("todo")) || [];
    setState(old);
  }, []);

  useEffect(() => {
    localStorage.setItem("todo", JSON.stringify(state));
  }, [state]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setState([...state, text]);
    setText("");
  }

  function deleteBtn(id) {
    setState(state.filter((el, i) => i !== id));
  }

  function editBtn(id) {
    const updated = state.map((el, i) => {
        if (i === id) {
        return prompt("Edit task", el) || el;
      }
      return el;
    }
);
    setState(updated);
  }

  return (
    <div className="todo-wrapper">
      <div className="todo-card">
        <h1 className="todo-title"> Todo App</h1>

        <form className="todo-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter the name"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button type="submit">Add</button>
        </form>

        <div className="todo-list">
          {state.map((el, i) => (
            <div className="todo-item" key={i}>
              <span>{el}</span>
              <div className="actions">
                <button className="edit" onClick={() => editBtn(i)}>
                  Edit
                </button>
                <button className="delete" onClick={() => deleteBtn(i)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}