import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from "react-hot-toast";

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
    <Toaster
  position="bottom-right"
  toastOptions={{
    duration: 4000,
    style: {
      background: "#ffffff",
      color: "#1a1a1a",
      border: "1px solid rgba(0, 0, 0, 0.04)",
      borderRadius: "20px",
      boxShadow:
        "0 4px 16px rgba(0,0,0,.02),0 16px 48px rgba(0,0,0,.04)",
      padding: "16px 20px",
      fontSize: "0.92rem",
      fontWeight: "400",
      fontFamily: "inherit",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
      backgroundColor: "rgba(255,255,255,.85)",
    },
  }}
/>
  </BrowserRouter>,
)
