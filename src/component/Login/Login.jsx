import React from "react";
import "./Login.css";

const Login = () => {
  return (
    <div
      className="login "
      onSubmit={(e) => {
        alert("Loging Successfull....");
      }}
    >
      <form action="">
        <span className="login-title">Loging Page</span>
        <div className="list">
          <label htmlFor="email">Email</label>
          <input
            type="text"
            className="email"
            required
            placeholder="---enter email"
          />
        </div>

        <div className="list">
          <label htmlFor="password">Password</label>
          <input
            type="text"
            className="password"
            placeholder="type the Password"
            required
          />
        </div>

        <button className="login-btn">Loging</button>
      </form>
    </div>
  );
};

export default Login;
