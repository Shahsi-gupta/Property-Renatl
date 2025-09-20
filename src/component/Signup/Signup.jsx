import React from "react";
import "./Signup.css";

const Signup = () => {
  return (
    <div
      className="login "
      onSubmit={(e) => {
        alert("Signup Successfull....");
      }}
    >
      <form action="">
        <span className="login-title">Signup Page</span>
        <div className="list">
          <label htmlFor="name">Full Nqme</label>
          <input
            type="text"
            className="email"
            required
            placeholder="Enter you Name"
          />
        </div>

        <div className="list">
          <label htmlFor="e mail">Email</label>
          <input
            type="text"
            className="password"
            placeholder="Type  Email"
            required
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

        <div className="list">
          <label htmlFor="password">Confirm Password</label>
          <input
            type="text"
            className="password"
            placeholder="Confirm Password"
            required
          />
        </div>

        <button className="login-btn">Signup</button>
      </form>
    </div>
  );
};

export default Signup;
