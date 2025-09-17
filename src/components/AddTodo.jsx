import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";

function AddTodo() {
  const [input, setInput] = useState("");
  const dispatch = useDispatch();

  const addTodoHandler = (e) => {
    e.preventDefault();
    dispatch(addTodo(input));
    setInput("");
  };

  return (
    <form onSubmit={addTodoHandler} className="relative flex items-center">
      <input
        type="text"
        className="w-full bg-gray-700/50 rounded-lg border border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 text-base outline-none text-gray-100 py-3 px-4 leading-8 transition-colors duration-200 ease-in-out placeholder-gray-400"
        placeholder="What needs to be done?"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        type="submit"
        className="absolute right-2 text-white bg-gradient-to-r from-blue-500 to-purple-500 border-0 py-2 px-6 focus:outline-none hover:from-blue-600 hover:to-purple-600 rounded-lg text-lg transition-all duration-200 flex items-center gap-2"
      >
        <span>Add</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 4.5v15m7.5-7.5h-15"
          />
        </svg>
      </button>
    </form>
  );
}

export default AddTodo;
