import { createContext, useState, useEffect, useContext } from "react";
import { AuthContext } from "./AuthContext";

export const BookingContext = createContext();

export const BookingProvider = ({ children }) => {

  const {user} = useContext(AuthContext)


  const [lodding,setLodding] = useState(false)
  const [myBooking,setMyBooking] = useState([])

   useEffect(() => {

        if(!user) return;
        if(!lodding)
  
          fetch("http://localhost:8585/Car-Rent/MyBooking", {
              method: "POST",
              headers: {
                  "Content-Type": "application/x-www-form-urlencoded"
              },
              body: new URLSearchParams({
                  dataBaseUser: user.database
              }).toString()
          })
              .then(res => res.json())
              .then(data => {
                  setMyBooking(data)
                  setLodding(true)
              })
              .catch(err => console.error(err));
      }, [lodding,user]);



 

  return (
    <BookingContext.Provider value={{ myBooking,setMyBooking }}>
      {children}
    </BookingContext.Provider>
  );
};
