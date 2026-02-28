//this is meeting.jsx
import React,{useState,useEffect} from "react"
import { useNavigate } from "react-router-dom";
import "../css/Meeting.css"
import { useSocket } from "./socket"
function Meeting(){
    const{Socket}=useSocket();
    const navigate=useNavigate();
    const[email,setEmail]=useState();
    const[roomId,setRoomId]=useState();
    const handleRoomJoin =({roomId})=>{
        navigate(`/Room/${roomId}`);
    }
    useEffect(()=>{
        Socket.on('joined-room',handleJoinRoom)
    },[Socket])
    const handleJoinRoom=()=>{
        Socket.emit("join-room",{emailId:email,roomId})
    }
    return(
        <>
        <div className="Meeting-container">
            <div className="Meeting-Input-Container">
                <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Enter Email"/>
                <input type="text" value={roomId} onChange={e=>setRoomId(e.target.value)} placeholder="Enter room code"/>
                <button onClick={handleJoinRoom}>Enter room</button>
            </div>
        </div>
        Meeting
        </>
    )
}
export default Meeting