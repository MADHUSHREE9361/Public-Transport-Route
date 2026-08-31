import { useState } from "react";
import "./Login.css";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleLogin(e) {

        e.preventDefault();

        alert("Backend login next step-la connect pannuvom");

    }

    return (

        <div className="login-container">

            <div className="login-left">

                <h1>Smart Transport</h1>

                <p>

                    Public Transport Route Planning &
                    Passenger Information System

                </p>

            </div>

            <div className="login-right">

                <form onSubmit={handleLogin}>

                    <h2>Admin Login</h2>

                    <input

                        type="email"

                        placeholder="Email"

                        value={email}

                        onChange={(e)=>setEmail(e.target.value)}

                    />

                    <input

                        type="password"

                        placeholder="Password"

                        value={password}

                        onChange={(e)=>setPassword(e.target.value)}

                    />

                    <button>

                        Login

                    </button>

                </form>

            </div>

        </div>

    );

}

export default Login;