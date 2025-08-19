// import React from "react";
// import LoginForm from "./LoginPage";
// import RegisterForm from "../Components/Login/RegisterForm"

// const LoginPage = () => {
//   const handleLogin = async (credentials) => {
//     try {
//       const res = await fetch("http://localhost:1337/api/auth/local", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           identifier: credentials.email,
//           password: credentials.password,
//         }),
//       });
//       const data = await res.json();
//       if (data.jwt) {
//         alert("Login successful!");
//         // Save token and redirect if needed
//       } else {
//         alert("Login failed!");
//       }
//     } catch (err) {
//       console.error("Login error", err);
//     }
//   };

//   return <LoginForm onSubmit={handleLogin} />;
// };

// export default LoginPage;

import React, { useState } from "react";
import "../Components/Login/AuthForm.css";
import LoginForm from "../Components/Login/LoginForm";
import '../Pages/CSS/LoginPage.css'

const LoginPage = () => {
  const [users,] = useState([
    // mock user for testing
    { email: "test@buyget.com", password: "12345678", username: "TestUser" },
  ]);
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogin = ({ email, password }) => {
    const user = users.find(
      (u) => u.email === email && u.password === password
    );
    if (user) {
      setCurrentUser(user);
      alert(`Welcome back, ${user.username}!`);
    } else {
      alert("Invalid email or password");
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
        <LoginForm onLogin={handleLogin} />
      )}
    </div>
  );
};

export default LoginPage;



