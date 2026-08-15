import { useState } from "react";
import "./LoginForm.css";

function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  function toggleShowPassword() {
    setShowPassword(!showPassword);
  }

  return (
    <div className="login-form-container">
      <input placeholder="Email" className="login-input" />
      <div>
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          className="login-input"
        />
        <button className="show-password-button" onClick={toggleShowPassword}>
          {showPassword ? "Hide" : "Show"}
        </button>
      </div>
      <div>
        <button className="login-button">Login</button>
        <button className="login-button">Sign up</button>
      </div>
    </div>
  );
}

export default LoginForm;
