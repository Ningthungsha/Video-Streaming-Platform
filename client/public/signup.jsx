import "./Auth.css";

function Signup(){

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


<button>
Sign Up
</button>


<p>
Already have account?
<a href="/login"> Login</a>
</p>


</div>

)

}

export default Signup;