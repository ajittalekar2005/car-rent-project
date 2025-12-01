import React, { useState, useRef } from 'react';
import styles from '../css/login.module.css';
import { useNavigate } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from "gsap";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Login() {

  const currentRef = useRef(null);
  const currentRef2 = useRef(null);

  const {user, setUser } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  useGSAP(() => {
    const t = gsap.timeline();
    gsap.from(".login-container", { x: 200, opacity: 0, ease: "power3.out" });
    t.from(".input-value", { x: 200, opacity: 0, stagger: 0.1 });
    t.from(currentRef.current, { y: -200, opacity: 0 });
    t.from(currentRef2.current, { y: 200, opacity: 0 });
    gsap.from(".create-account", { x: -300, opacity: 0 });
  });

  const handleLogin = async (e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=(?:.*[A-Za-z]){2,})(?=(?:.*\d){2,}).+$/;

    if (!emailRegex.test(email)) {
      alert("Enter valid email");
      return;
    }

    if (!passwordRegex.test(password)) {
      alert("Password must contain at least 2 letters and 2 numbers");
      return;
    }

    try {
      const response = await fetch("http://localhost:8585/Car-Rent/GetData", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
          userEmail: email,
          userPassword: password,
          check: "login"
        }).toString()
      });

      const text = await response.text();
      const data = text ? JSON.parse(text) : {};
      
    


     if (data.status === true) {

      const userData = {
        username: data.name,
        userId: data.id,
        email: data.email,
        database: data.name,
        status :  data.status,
        userImage : data.userImage
      };

        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData);
        navigate("/");
} else {
        alert("User not found or password incorrect");
      }

    } catch (error) {
      console.error("Login Error:", error);
      alert("Server error. Try again later.");
    }
  };

  return (
    <div className={styles.login}>
      <div className={`${styles['login-container']} login-container`}>

        <div className={styles['login-name']}>
          <div className={styles.user} ref={currentRef}>Welcome</div>
          <div className={styles.sign} ref={currentRef2}>Back</div>
        </div>

        <form onSubmit={handleLogin}>

          <div className={styles['input-field']}>

            <div className={`${styles['input-value']} input-value`}>
              <label>Email</label>
              <input
                type="email"
                className={styles.value}
                placeholder="Enter your email"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className={`${styles['input-value']} input-value`}>
              <label>Password</label>
              <input
                type="password"
                className={styles.value}
                placeholder="Enter your password"
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

          </div>

          <div className={styles['hav-account']}>
            <div>Don't have an account?</div>
            <div className={styles.click} onClick={() => navigate("/signup")}>
              Sign up here
            </div>
          </div>

          <button type="submit" className={`${styles['create-account']} create-account`}>
            Login
          </button>

        </form>

      </div>
    </div>
  );
}

export default Login;
