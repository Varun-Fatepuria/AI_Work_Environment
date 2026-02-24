import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./Dashboard.jsx";
import Login from './Login.jsx'
function App() {
  return(
  <>
  <Router>
    <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/Dashboard' element={<Dashboard/>}/>
    </Routes>
  </Router>
  </>
  )
}

export default App
