// This is a Todo list component
// It allows for adding and removing of tasks
// It does this by utilizing usestate in order to store and update inputs, that are then made into "todos"
// It also utilizes conditional rendering much like the Counter component in order to display a message when there are no messages
import { useState } from "react";

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (input.trim() === "") return;
    setTodos([...todos, input]);
    setInput("");
  };

  const removeTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h1 className="text-2xl text-black font-bold mb-4">Todo List</h1>

      <div className="flex gap-2 mb-4">
        <input
          className="border text-black px-2 py-2 w-64"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a task"
        />
        <button
          className="bg-blue-600 text-white px-4 py-2"
          onClick={addTodo}
        >
          Add
        </button>
      </div>

      {todos.length === 0 ? (
        <p className="text-black">No tasks available.</p>
      ) : (
        <ul className="list-disc ml-6 space-y-1">
          {todos.map((todo, index) => (
            <li key={index} className="flex text-black justify-between w-72">
              {todo}
              <button
                className="text-red-600 hover:underline"
                onClick={() => removeTodo(index)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TodoList;
