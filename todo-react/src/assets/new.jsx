import React, { useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [subText, setSubText] = useState("");
  const [editId, setEditId] = useState(null);
  const [editSubIndex, setEditSubIndex] = useState(null);
  const [inputField, setInputField] = useState(false);

  const addOrUpdateTodo = () => {
    if (text.trim() === "") return;

    if (editId && editSubIndex === null) {
      setTodos((prev) =>
        prev.map((todo) => (todo.id === editId ? { ...todo, text } : todo))
      );
      setEditId(null);
      setInputField(false);
    } else {
      const newTodo = {
        id: Date.now(),
        text: text,
        completed: false,
        subTexts: [],
      };
      setTodos([...todos, newTodo]);
    }

    setText("");
  };

  const toggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const editTodo = (id) => {
    const todoToEdit = todos.find((todo) => todo.id === id);
    if (todoToEdit) {
      setInputField(true);
      setText(todoToEdit.text);
      setEditId(id);
      setEditSubIndex(null);
    }
  };

  const addingOrUpdatingSubText = (id) => {
    if (subText.trim() === "") return;

    setTodos((prevTodos) =>
      prevTodos.map((todo) => {
        if (todo.id === id) {
          const updatedSubTexts = [...(todo.subTexts || [])];

          if (editSubIndex !== null) {
            updatedSubTexts[editSubIndex] = subText;
          } else {
            updatedSubTexts.push(subText);
          }
          return { ...todo, subTexts: updatedSubTexts };
        }
        return todo;
      })
    );

    setSubText("");
    setEditSubIndex(null);
    setEditId(null);
    setInputField(false);
  };

  const editSubText = (id, index) => {
    const todo = todos.find((t) => t.id === id);
    if (todo && todo.subTexts[index]) {
      setInputField(true);
      setEditId(id);
      setEditSubIndex(index);
      setSubText(todo.subTexts[index]);
    }
  };

  const deleteSubText = (id, index) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              subTexts: todo.subTexts.filter((_, i) => i !== index),
            }
          : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.filter((todo) => !(todo.id === id && todo.completed))
    );
    if (editId === id) {
      setEditId(null);
      setText("");
      setInputField(false);
    }
  };
  console.log(todos);
  return (
    <div className="h-screen bg-black">
      <div className="bg-gray-900 mx-auto max-w-5xl px-8 py-10 border border-white">
        <h1 className="text-3xl text-white font-semibold mb-5">My Tasks</h1>

        <div className="flex gap-3 mb-6">
          <button
            onClick={addOrUpdateTodo}
            className="text-white border rounded-2xl px-3 py-1 bg-blue-500 font-semibold"
          >
            {editId && editSubIndex === null ? "Update Task" : "Add Task"}
          </button>
          <input
            className="border border-white px-3 py-1 rounded-2xl bg-white w-[40%]"
            placeholder="Enter the text..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <div className="relative w-[40%]">
            {inputField && (
              <div>
                <input
                  className="border border-white px-3 py-1 rounded-2xl bg-white w-full"
                  placeholder="Enter subtext..."
                  value={subText}
                  onChange={(e) => setSubText(e.target.value)}
                />
                <button
                  className="text-white border rounded-2xl px-3 py-1 bg-blue-500 font-semibold absolute right-2"
                  onClick={() => addingOrUpdatingSubText(editId)}
                >
                  {editSubIndex !== null ? "Update" : "Add"}
                </button>
              </div>
            )}
          </div>
        </div>

        <ul className="space-y-3">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between bg-gray-800 text-white px-4 py-2 rounded-xl"
            >
              <div className="flex items-start gap-2">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="h-5 w-5 mt-1"
                />
                <div>
                  <span
                    className={`${
                      todo.completed ? "line-through text-gray-400" : ""
                    }`}
                  >
                    {todo.text}
                  </span>
                  {todo.subTexts && (
                    <ul className="mt-2 ml-6 list-disc text-sm text-gray-300 space-y-1">
                      {todo.subTexts.map((subTodo, index) => (
                        <li key={index}>
                          {subTodo}
                          <button
                            className="bg-green-600 px-2 rounded-2xl ml-3"
                            onClick={() => editSubText(todo.id, index)}
                          >
                            Edit
                          </button>
                          <button
                            className="bg-red-600 rounded-2xl ml-3 px-1"
                            onClick={() => deleteSubText(todo.id, index)}
                          >
                            Delete
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
              <div>
                <button
                  className="bg-green-500 text-white px-6 py-1 rounded-xl mr-5"
                  onClick={() => editTodo(todo.id)}
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded-xl"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
