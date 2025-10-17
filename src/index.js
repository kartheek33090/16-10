import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import Navbar from "./components/Navbar";
import Courses from "./pages/Courses";
import Home from "./pages/Home";
import StudentDashboard from "./pages/StudentDashboard";
import TodoList from "./ToDoList";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <TodoList/>
  </React.StrictMode>
);