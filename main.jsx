import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import "./i18n.js";
import "./questions.js";
import "./metiers.js";
import "./illus.js";
import "./config.js";
import "./pdf.js";
import App from "./app.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
