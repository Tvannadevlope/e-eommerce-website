import React, { useState } from "react";
import LoginForm from "../Components/Login/LoginForm";
import RegisterForm from "../Components/Login/RegisterForm";

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [users, setUsers] = useState([]); // local array to store users
  const [currentUser, setCurrentUser] = useState(null);

  const handleRegister = ({ username, email, password }) => {
    const existing = users.find((user) => user.email === email);
    if (existing) {
      alert("User already exists");
      return;
    }
    const newUser = { username, email, password };
    setUsers([...users, newUser]);
    alert("Registered successfully. Now login.");
    setIsLogin(true);
  };

  const handleLogin = ({ email, password }) => {
    const user = users.find(
      (user) => user.email === email && user.password === password
    );
    if (user) {
      setCurrentUser(user);
      alert(`Welcome back, ${user.username}!`);
    } else {
      alert("Invalid credentials");
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <div>
      {currentUser ? (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
          <h2>Hello, {currentUser.username} 👋</h2>
          <p>You are logged in as: {currentUser.email}</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <>
          {isLogin ? (
            <LoginForm onLogin={handleLogin} />
          ) : (
            <RegisterForm onRegister={handleRegister} />
          )}
          <div style={{ textAlign: "center", marginTop: "10px" }}>
            <button
              onClick={() => setIsLogin(!isLogin)}
              style={{
                background: "none",
                border: "none",
                textDecoration: "underline",
                cursor: "pointer",
                marginTop: "10px",
              }}
            >
              {isLogin
                ? "Don't have an account? Register"
                : "Already have an account? Login"}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default AuthPage;
