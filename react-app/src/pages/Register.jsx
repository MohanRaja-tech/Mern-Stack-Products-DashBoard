import {useState} from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/Register.css';

function Register(){
      const [username, setUsername] = useState("");
      const [password, setPassword] = useState("");
      const navigate = useNavigate();
      
      const register = async() => {
        await fetch("http://localhost:5000/register", {
            method : "POST",
            headers : {"Content-Type" : "application/json"},
            body : JSON.stringify({username,password})
        });
        alert("Registered SuccessFully");
        navigate('/');
      };
      return (
          <div className="register-container">
              <div className="register-box">
                <h2>Create Account</h2>
                <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
                <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
                <button onClick={register}>Register</button>
              </div>
          </div>
      )
}
export default Register;