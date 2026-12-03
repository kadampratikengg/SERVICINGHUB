import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./assets/css/main.css";
import { syncCacheVersion } from "./utils/cacheManager";

syncCacheVersion();

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);
