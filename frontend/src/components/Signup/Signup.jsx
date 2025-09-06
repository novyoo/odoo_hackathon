import React from 'react';
import './Signup.css';

function Signup({ switchToLogin }) {
    
    return (
        <div className="signup">
            <h2 className="logo">ECO FINDS</h2>
            <div className="container">
                <div className="inputs">
                    {/* username*/}
                    <div className="input">
                        <img src="/person.png" alt="person" />
                        <input type="text" placeholder="Username" />
                    </div>
                    {/* email*/}
                    <div className="input">
                        <img src="/mail.png" alt="mail" />
                        <input type="email" placeholder="Email" />
                    </div>
                    {/* password*/}
                    <div className="input">
                        <img src="/password.png" alt="password" />
                        <input type="password" placeholder="Password" />
                    </div>
                    {/* confirm-password*/}
                    <div className="input">
                        <img src="/password.png" alt="confirm password" />
                        <input type="password" placeholder="Confirm Password" />
                    </div>
                </div>
                <div className="submit-col">
                    <button>Sign Up</button>
                </div>
                <div className="login">Already have an account?
                    <span>
                        <button onClick={switchToLogin}>Login here!</button>
                    </span>
                </div>
            </div>
        </div>
    )
}

export default Signup