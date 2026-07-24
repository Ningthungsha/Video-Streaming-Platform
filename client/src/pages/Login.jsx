import {useNavigate} from "react-router-dom";
import "./Auth.css";

function Login(){
     const navigate = useNavigate();

return(

<div className="auth-container">

<h1>RoelStream</h1>

<h2>Login</h2>

<input 
type="email"
placeholder="Enter Email"
/>

<input 
type="password"
placeholder="Enter Password"/>

<button
  onClick={() => {
    alert("Login successful!");
    navigate("/");
  }} > Login
</button>

<p>
Don't have an account?
<a href="/signup"> Sign Up</a>
</p>

</div>

)

}

export default Login;