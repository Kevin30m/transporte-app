import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import { ViajesProvider } from "./context/ViajesContext";
import { ChoferesProvider } from "./context/ChoferesContext";

import { AuthProvider } from "./context/AuthContext"

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <ViajesProvider>
        <ChoferesProvider>
          <App />
        </ChoferesProvider>
      </ViajesProvider>
    </AuthProvider>
  </React.StrictMode>,
)

