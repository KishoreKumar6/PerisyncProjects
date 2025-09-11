import React, { useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  const addTodo = () => {
    if (text.trim() === "") return;
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setText("");
  };

  const toggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => {
        if (todo.id === id) {
          return { ...todo, completed: !todo.completed };
        }
        return todo;
      })
    );
  };

  const deleteTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.filter((todo) => {
        return !(todo.id === id && todo.completed);
      })
    );
  };

  return (
    <div className="h-screen bg-black">
      <div className="bg-gray-900 mx-auto max-w-5xl px-8 py-10 border border-white">
        <h1 className="text-3xl text-white font-semibold mb-5">My Tasks</h1>

        <div className="flex gap-3 mb-6">
          <button
            onClick={addTodo}
            className="text-white border rounded-2xl px-3 py-1 bg-blue-500 font-semibold"
          >
            Add Task
          </button>
          <input
            className="border border-white px-3 py-1 rounded-2xl bg-white w-[40%]"
            placeholder="Enter the text..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>

        <ul className="space-y-3">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between bg-gray-800 text-white px-4 py-2 rounded-xl"
            >
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="h-5 w-5"
                />
                <span
                  className={`${
                    todo.completed ? "line-through text-gray-400" : ""
                  }`}
                >
                  {todo.text}
                </span>
              </div>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="bg-red-500 text-white px-3 py-1 rounded-xl"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
