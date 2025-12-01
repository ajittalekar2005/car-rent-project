import React, { useEffect } from 'react'
import styles from '../css/signup.module.css'
import { useNavigate } from 'react-router-dom'
import { useRef } from 'react';
import gsap from "gsap";
import { useState } from 'react';
function SignUp() {
  const navigate = useNavigate();
  const currentRef = useRef(null);
  const currentRef2 = useRef(null);
  const erroeRef = useRef(null);
   


  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
    const t = gsap.timeline();
    
    useEffect(()=>{
        t.from(".login-container",{
            x:200,
            opacity:0,
            ease:"power3.out"
        })
        t.from(currentRef2.current,{
          y:200,
          opacity:0,
          ease:"power3.out"
      })
        t.from(".input-value",{
            x:200,
            opacity:0,
            ease:"power3.out",
            stagger:0.1
        })
    
       t.from(currentRef.current,{
            y:-200,
            opacity:0,
            ease:"power3.out"
        })
        gsap.from(".create-account",{
            x:-200,
            opacity:0,
            ease:"power3.out"
        })

     
    },[])

    const handalSignUp = (e) => {
      e.preventDefault();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const passwordRegex = /^(?=(?:.*[A-Za-z]){2,})(?=(?:.*\d){2,}).+$/;
      const usernameRegex = /^[A-Za-z ]{4,}$/;
      
      if (usernameRegex.test(name) && emailRegex.test(email) && passwordRegex.test(password)) {
        fetch("http://localhost:8585/Car-Rent/GetData", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            userName: name,
            userPassword: password,
            userEmail: email,
            check: "signUp"
          })
        })
        .then(res => res.json())
        .then(data => {        
          if (data.status === 'true') {
            navigate("/login");
          } else {
            alert("User already exists try to another email");
          }
        })
        .catch(err => console.error("Fetch error:", err));

      } else if(!usernameRegex.test(name)){

        erroeRef.current.textContent = "Name must be at least 4 characters long";

      }
      else if(!emailRegex.test(email)) {
        
        erroeRef.current.textContent = "enter a valid email";

      }
      else{
        erroeRef.current.textContent = "password must contain 2 alphabate and 2 number";

      }
    }

  return (
     <div className={styles.login}>
         <div className={`${styles['login-container']} login-container`} >
             <p ref={erroeRef} style={{color:"red"}}></p>
           <div className={styles['login-name']}>
            
              <div className={styles.user} ref={currentRef}>User</div>
              <div className={styles.sign} ref={currentRef2} >Sign Up</div>
           </div>
      <form action="">
           <div className={styles['input-field']}>

              <div className={`${styles['input-value']} input-value`}>
                <label htmlFor="user" className={styles.name}>Name</label>
                <input type="text" id="user" className={styles.value} placeholder='enter user name' required onChange={(e) => setName(e.target.value)}/>
              </div>

              <div className={`${styles['input-value']} input-value`}>
                <label htmlFor="email" className={styles.name}>Email</label>
                <input type="email" id="email" className={styles.value} placeholder='Enter Email' required onChange={(e) => setEmail(e.target.value)}/>
              </div>

              <div className={`${styles['input-value']} input-value`}>
                <label htmlFor="password" className={styles.name}>password</label>
                <input type="password" id="password" placeholder="Enter password" className={styles.value} required onChange={(e) => setPassword(e.target.value)}/>
              </div>

           </div>
          <div className={`${styles['hav-account']} hav-account`}>
            <div className="">Already have an account?</div>
            <div className={styles.click} onClick={()=>navigate("/login")}>Click hear</div>
          </div>
      
          <input type="submit"  className={`${styles['create-account']} create-account`} onClick={handalSignUp}/>
          </form>
       </div>
  
   
    </div>
  )
}

export default SignUp
