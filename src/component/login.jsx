
import React from 'react';
import "../style/Login.css";
import logo from "../assets/Gemini_Generated_Image_d8scabd8scabd8sc.png";


const App = () => {
  return (
    <div className="login-container">
      <div className="login-bar"></div>
      <div className="login-form">
        <div className="logo">
          <img
            src={logo}
            alt=""
            style={{ height: "150px", filter: "brightness(1.2) contrast(1.3)" }}
          />
        </div>

        <h1 className="Wel">Welcome Back.</h1>
        <p>Log in to your account.</p>

        <div className="input-group">
          <input type="email" placeholder="Email Address" />
        </div>
        <div className="input-group">
          <input type="password" placeholder="Password" />
        </div>

        <div className="forgot-password">
          <a href="#">Forgot password?</a>
        </div>

        <button className="login-btn">Log In</button>

        <div className="divider">Or continue with</div>

        <div className="social-buttons">
          <button>
            <img
              src="https://img.icons8.com/color/20/000000/google-logo.png"
              alt="Google"
            />
            Google
          </button>
          <button>
            <img
              src="https://img.icons8.com/color/20/000000/microsoft.png"
              alt="Microsoft"
            />
            Microsoft
          </button>
        </div>

        <div className="signup-link">
          Don’t have an account? <a href="/signup">Sign Up</a>
        </div>
      </div>
    </div>
  );
};

export default App;