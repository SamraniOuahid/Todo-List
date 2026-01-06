import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { TaskProvider } from './TaskContext.jsx'

createRoot(document.getElementById('root')).render(
  <TaskProvider>
    <StrictMode>
    <App style={{ direction: "rtl", width: "60%" }}/>
  </StrictMode>,
  </TaskProvider>
)
