import React from 'react';
import './Login.css';

function Login({ switchToSignup }) {
    return (
        <div className="login">
            <h2 className="logo">ECO FINDS</h2>
            <div className="container">
                <div className="inputs">
                    {/* username*/}
                    <div className="input">
                        <img src="/person.png" alt="person" />
                        <input type="text" placeholder="Username or Email" />
                    </div>
                    {/* password*/}
                    <div className="input">
                        <img src="/password.png" alt="password" />
                        <input type="password" placeholder="Password" />
                    </div>
                </div>
                <div className="submit-col">
                    <button>Login</button>
                </div>
                <div className="login">Don't have an account?
                    <span>
                        <button onClick={switchToSignup}>Signup here!</button>
                    </span>
                </div>
            </div>
        </div>
    )
}

export default Login