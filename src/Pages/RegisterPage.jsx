import React from "react";
import RegisterForm from "../Components/Login/RegisterForm";

const RegisterPage = () => {
  const handleRegister = async ({ username, email, password }) => {
    try {
      const res = await fetch("http://localhost:1337/api/auth/local/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });

      const data = await res.json();

      if (data.jwt) {
        localStorage.setItem("token", data.jwt);
        localStorage.setItem("user", JSON.stringify(data.user));
        alert("Registration successful!");
        window.location.href = "/";
      } else {
        alert(data.error.message || "Registration failed!");
      }
    } catch (err) {
      console.error("Registration error", err);
      alert("Registration error occurred");
    }
  };

  return <RegisterForm onSubmit={handleRegister} />;
};

export default RegisterPage;
