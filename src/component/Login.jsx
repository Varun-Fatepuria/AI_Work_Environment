//this is Login.jsx
import React from "react";
import "../css/Login.css"
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
function Login() {
    const navigate=useNavigate()
return(
    <>
       <div class="Login_div" >
        <form>
            <label class="Login_label" >Welcome To AWE!</label> <br/>
            <GoogleLogin 
            theme="outline"
            size="large"
            shape="pill"
            text="continue_with"
            width="260"
            onSuccess={(credentialResponse)=>{
                console.log(credentialResponse)
                console.log(jwtDecode(credentialResponse.credential))
                navigate("/Dashboard")
            }} 
            onError={()=> console.log("Login Failed!!")}
            auto_select={true}/>
        </form>
       </div>
    </>
)
}
export default Login