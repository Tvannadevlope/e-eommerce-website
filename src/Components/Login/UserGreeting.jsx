import React from "react";

const UserGreeting = ({ username, email, onLogout }) => {
  return (
    <div className="user-greeting">
      <h3>
        Hello, <strong>{username}</strong> <span role="img" aria-label="wave">👋</span>
      </h3>
      <p>
        You are logged in as: <em>{email}</em>
      </p>
      <button onClick={onLogout} className="logout-btn">Logout</button>
    </div>
  );
};

export default UserGreeting;
