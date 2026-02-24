import React from "react";
import { createRoot } from 'react-dom/client'
import App from './component/App.jsx'
import { GoogleOAuthProvider } from "@react-oauth/google"
const googleid =import.meta.env.VITE_googleClientID;
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
  <GoogleOAuthProvider clientId={googleid}>
    <App />
  </GoogleOAuthProvider>
  </React.StrictMode>,
)
