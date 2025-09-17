import { useState } from "react";
import "./App.css";
import AddTodo from "./components/AddTodo";
import Todos from "./components/Todos";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-4">
              Redux Toolkit Todo App
            </h1>
            <p className="text-gray-400 text-lg">
              Organize your tasks with style
            </p>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl shadow-2xl p-6 mb-8">
            <AddTodo />
          </div>

          <div className="bg-gray-800/30 backdrop-blur-lg rounded-xl shadow-2xl p-6">
            <Todos />
          </div>
        </div>
      </div>
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
