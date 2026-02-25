//this is meeting.jsx
import React from "react"
import "../css/Meeting.css"
import { useSocket } from "./socket"
function Meeting(){
    Socket.emit('join-room',{roomId : '1', emailId: 'abc@example.com'})
    return(
        <>
        <div className="Meeting-container">
            <div className="Meeting-Input-Container">
                <input type="email" placeholder="Enter Email"/>
                <input type="text" placeholder="Enter room code"/>
                <button>Enter room</button>
            </div>
        </div>
        Meeting
        </>
    )
}
export default Meeting