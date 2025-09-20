import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";  // ✅ sahi import
import "./index.css";  // Tailwind CSS
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
