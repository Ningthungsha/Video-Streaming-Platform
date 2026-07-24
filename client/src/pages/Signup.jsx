import {useNavigate} from "react-router-dom";
import "./Auth.css";


function Signup(){
    const navigate = useNavigate();

return(

<div className="auth-container">

<h1>RoelStream</h1>

<h2>Create Account</h2>


<input
type="text"
placeholder="Full Name"
/>


<input
type="email"
placeholder="Email"
/>


<input
type="password"
placeholder="Password"
/>


<input
type="password"
placeholder="Confirm Password"
/>

<button
  onClick={() => {
    alert("Account created successfully!");
    navigate("/login");
  }}
>
  Sign Up
</button>


<p>
Already have account?
<a href="/login"> Login</a>
</p>


</div>

)}

export default Signup;