import React from "react";
import "./Help.css";

const Help = () => {
  return (
    <div className="help" onSubmit={(e) => alert("Thanks for Call")}>
      <form action="">
        <span className="help-title">Help</span>
        <div className="list">
          <label htmlFor="name">UserName</label>
          <input type="text" required />
        </div>

        <div className="list">
          <label htmlFor="name">Email</label>
          <input type="email" required />
        </div>

        <div className="list">
          <label htmlFor="name">Message</label>
          <input type="text" required />
        </div>

        <button className="login-btn">Signup</button>
      </form>
    </div>
  );
};

export default Help;
