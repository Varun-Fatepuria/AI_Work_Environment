//this is Dashboard.jsx
import React from "react"
import "../css/Dashboard.css"
import { useNavigate } from "react-router-dom"
function Dashboard(){
    const navigate=useNavigate();
    const goTOMeeting=()=>{
        navigate('/Meeting');
    }
    return(
        <>
        <button onClick={goTOMeeting}>Meeting</button>
        </>
    )
}
export default Dashboard