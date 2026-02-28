//this is App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./Dashboard.jsx";
import Login from './Login.jsx'
import Meeting from './meeting.jsx'
import { SocketProvider } from "./socket.jsx";
function App() {
  return(
  <>
  <Router>
    <SocketProvider>
    <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/Dashboard' element={<Dashboard/>}/>
        <Route path='/Meeting' element={<Meeting/>}/>
        <Route path='/Room/:roomId' element={<Room/>}/>
    </Routes>
    </SocketProvider>
  </Router>
  </>
  )
}

export default App
