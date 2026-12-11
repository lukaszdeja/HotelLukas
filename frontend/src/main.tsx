import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { AutoryzacjaProvider } from "./context/AutoryzacjaContext";
import App from "./App";
import "./index.css";

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <AutoryzacjaProvider>
                <App />
            </AutoryzacjaProvider>
        </BrowserRouter>
    </StrictMode>
);