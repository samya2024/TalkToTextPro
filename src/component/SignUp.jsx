import React from "react";
import logo from "../assets/Gemini_Generated_Image_d8scabd8scabd8sc.png";
import "../style/Signup.css";

const SignUp = () => {
  return (
    <div className="signup-container">
      <div className="signup-bar"></div>
      <div className="signup-form">
        <div className="logo">
          <img
            src={logo}
            alt="Noted AI Logo"
            style={{ height: "150px", filter: "brightness(1.2) contrast(1.3)" }}
          />
        </div>

        <h1 className="Wel">Create Account</h1>
        <p>Fill in your details to sign up.</p>

        <form>
          <div className="input-group">
            <input type="text" placeholder="Full Name" required />
          </div>
          <div className="input-group">
            <input type="email" placeholder="Email Address" required />
          </div>
          <div className="input-group">
            <input type="password" placeholder="Password" required />
          </div>
          <div className="input-group">
            <input type="password" placeholder="Confirm Password" required />
          </div>

          <button type="submit" className="signup-btn">
            Sign Up
          </button>
        </form>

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

        <div className="login-link">
          Already have an account? <a href="/">Login</a>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
