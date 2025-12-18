import {useState} from 'react';
import { useNavigate,Link } from "react-router-dom";
import '../css/Login.css';

function Login(){
     const [username, setUsername] = useState("");
     const [password, setPassword] = useState("");
     const navigate = useNavigate();

     const login = async () => {
        const res = await fetch("http://localhost:5000/login",{
            method : "POST",
            headers : {"Content-Type":"application/json"},
            body: JSON.stringify({username,password})
        });
        const data = await res.json();
        if(data.success){
            localStorage.setItem("token",data.token);
            navigate("/dashboard");

        }
        else{
            alert("Invalid Credentials");
        }
     };
     
     return (
         <div className="login-container">
             <div className="login-box">
                <h2>TechCorp Portal</h2>
                <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
                <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
                <button onClick={login}>Login</button>
                <p>New user? <Link to="/register">Register</Link></p>
             </div>
         </div>
     )
}
export default Login;