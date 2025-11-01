import React from "react";
import "./Login.css"
import axios from "axios";
const Login = () => {

    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");

    const handleSubmit = () => {
        const payload = {
            email: email,
            password: password
        }



        axios.post('https://api.escuelajs.co/api/v1/auth/login', payload)
            .then((res) => {
                alert("Login Successful");
                console.log(res.data);
            })
            .catch((error) => {
                alert("Login Failed");
                console.error(error);
            });
    }

    return (
        <div className="Logindiv">
            <p>Login page</p>
            <div className="firstdiv">
                <p>
                    Email
                </p>
                <input onChange={(e) => setEmail(e.target.value)} type="email" className="input" placeholder="Enter Your Email" />
            </div>
            <div className="seconddiv">
                <p>
                    Password
                </p>
                <input onChange={(e) => setPassword(e.target.value)} type="password" className="input" placeholder="Enter Your PassWord" />
            </div>
            <button className="btn" onClick={handleSubmit}>Login</button>
        </div>
    )
}

export default Login;