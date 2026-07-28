
import ReactDOM from "react-dom/client";

import {
BrowserRouter,
Routes,
Route
} from "react-router-dom";

import App from "./App";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Upload from "./pages/Upload";


ReactDOM.createRoot(
document.getElementById("root")
)
.render(

<BrowserRouter>

<Routes>

<Route path="/" element={<App/>}/>

<Route path="/login" element={<Login/>}/>

<Route path="/signup" element={<Signup/>}/>
<Route path="/Upload" element={<Upload/>}/>


</Routes>

</BrowserRouter>

);