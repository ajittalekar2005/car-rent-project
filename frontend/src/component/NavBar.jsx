import React, { useContext } from 'react'
import '../css/NavBar.css'
import {NavLink, Route, Routes, Navigate, useNavigate } from 'react-router-dom'
import Home from './Home'
import DashBord from './DashBord'
import AddCar from './AddCar'
import MyBooking from './MyBooking'
import Login from './Login'
import Car from './Car'
import SignUp from './SignUp'
import { useRef ,useEffect , useState} from 'react';
import DashBordDetails from '../Pages/DashBordDetails';
import ManageCar from '../Pages/ManageCar';
import ManageBooking from '../Pages/ManageBooking';
import BookedCar from './BookedCar';
import { AuthContext } from '../context/AuthContext'
function NavBar() {

  const nameref = useRef(null);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [img, setImg] = useState();
  const [logout,setLogout] = useState(1)
  const { user } = useContext(AuthContext)

  const navigator = useNavigate()

  useEffect(() => {
    user ? nameref.current.textContent = "Log Out" : nameref.current.textContent = "Sign In";

  }, [user]);

  
  useEffect(() => {
    if(!user || !user.userImage) return;
    if (user && user.userImage) {
      setImg(user.userImage);
    }
  }, [user]);


  useEffect(()=>{

  },[logout])

 

 

  const handelLogOut = ()=> {


     if(nameref.current.textContent === "Log Out") {
        localStorage.removeItem("user")
        localStorage.removeItem("bookingData")
        nameref.current.textContent = "Sign In"
        navigator("/")
        setLogout(pre=>pre+1)
        window.location.reload(); 
     } 
  }

  useEffect(()=>{

  },[isSignedIn])
  return (
    <>
      <div className="navbar-container">
        <div className="navbar-left">
          🏠CarREntal
        </div>
        <div className="navbar-center">
          <NavLink className="navbar-link" to="/">Home</NavLink>
          <NavLink className="navbar-link" to="/car">Car</NavLink>
          <NavLink className="navbar-link" to="/mybooking">My Booking</NavLink>
          <NavLink className="navbar-link" to="/addCar">Add Car</NavLink>

        </div>

        <div className="navbar-right">
          <NavLink className="navbar-link" to="/dashboard">Dashboard</NavLink>

          <div className="nav-image">
            
            {img? <img src={img} alt="imahe logo" /> : <div className='userName'><p>Rent</p></div>}
          </div>

        </div>
        <div className="navbar-login">
          <NavLink className="navbar-link" ref={nameref} to={isSignedIn ? "/" : "/login"} onClick={handelLogOut}>Sign In</NavLink>
        </div>
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/car" element={<Car />} />
        <Route path="/mybooking" element={user ? <MyBooking /> : <Navigate to="/login" />} />
        <Route path="/addCar" element={<AddCar />} />
        <Route path="/dashbord" element={<DashBord />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/bookedCar" element={<BookedCar />} />
        <Route path="/dashboard" element={user ? <DashBord /> : <Navigate to="/login" />}>
          <Route index element={<DashBordDetails />} />
          <Route path="manage-cars" element={<ManageCar />} />
          <Route path="manage-bookings" element={<ManageBooking />} />
        </Route>




      </Routes>

    </>
  )
}

export default NavBar
