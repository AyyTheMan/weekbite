/**
 * File: src/main.jsx
 * Purpose: Entry point that mounts the React application into index.html
 *          and imports the global base stylesheet.
 */

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
