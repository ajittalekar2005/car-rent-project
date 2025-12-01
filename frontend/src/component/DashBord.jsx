import React, { useContext, useEffect } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import Styles from '../css/dashBord.module.css';
import { useState , useRef} from 'react';
import {MdDone} from 'react-icons/md';
import { AuthContext } from '../context/AuthContext';

function DashBord() {
 
  const [img, setImg] = useState();

  const [name,setName] = useState("Ajit Talekar");
  const {user,setUser} = useContext(AuthContext)
  
  const fileInputRef = useRef(null);
  
const handelClick = (e) => {
  fileInputRef.current.click();
}


  const handleImageChange = (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const formData = new FormData();
  formData.append("image", file);
  formData.append("userId", user.userId);
  formData.append("userName", user.username);

  fetch("http://localhost:8585/Car-Rent/UserProfileImage", {
    method: "POST",
    body: formData
  })
  .then(res => res.json())
  .then(data => {

    setImg(data);

    setUser(prev => ({
      ...prev,
      userImage: data
    }));
  })
  .catch(err => console.log(err));
};


useEffect(() => {
  if (user && user.userImage) {
    setImg(user.userImage);
  }
}, [user]);


console.log()

const inputRef = useRef(null);
const buttonRef = useRef(null);
const changeNameRef = useRef(null);

const changeName = () => {
   inputRef.current.style.display = "block";    
   buttonRef.current.style.display = "block";

}


     const handleToggle = () => {
   
      inputRef.current.style.display = "none";    
      buttonRef.current.style.display = "none";  
    
  }
  

  return (
      <div className={Styles.main}>
      <div className={Styles.left}>
        <div className={Styles.image}>
          <div className={Styles.containImage} onClick={handelClick}>
            <input type="file" accept="image/*" onChange={handleImageChange} ref={fileInputRef} className={Styles.fileInput}/>
            {
                    
                    img ? (<img src={img} alt="profile" />) : <div className={Styles.uploadPlaceholder}>
                    <span className={Styles.plusIcon}>+</span>
                    <p>Click to upload profile image</p>
                    </div>
            
            }
          </div>
          <h3 onClick={changeName}>
             
            {user.username}

            </h3>
            <div className={Styles.changeName} ref={changeNameRef}>
               <input type="text" placeholder='Enter name' ref={inputRef} className={Styles.fileInput} onChange={(e) => setName(e.target.value)}/>
              <button ref={buttonRef} onClick={handleToggle} className={Styles.fileInput}><MdDone size={25} color="green" /></button>
            </div>
        </div>
        <nav className={Styles.nav}>
          <NavLink 
            to="/dashboard" 
            className={({ isActive }) => 
              isActive ? `${Styles.navLink} ${Styles.active}` : Styles.navLink
            }
          >
            <div className={Styles.navIcon}>📊</div>
            <span>Dashboard</span>
          </NavLink>
          <NavLink 
            to="manage-cars" 
            className={({ isActive }) => 
              isActive ? `${Styles.navLink} ${Styles.active}` : Styles.navLink
            }
          >
            <div className={Styles.navIcon}>🚗</div>
            <span>Manage Cars</span>
          </NavLink>
          <NavLink 
            to="manage-bookings" 
            className={({ isActive }) => 
              isActive ? `${Styles.navLink} ${Styles.active}` : Styles.navLink
            }
          >
            <div className={Styles.navIcon}>📅</div>
            <span>Manage Bookings</span>
          </NavLink>
        </nav>
      </div>
      <div className={Styles.right}>
         <Outlet /> 
      </div>
    </div>
   
  );
}

export default DashBord;
