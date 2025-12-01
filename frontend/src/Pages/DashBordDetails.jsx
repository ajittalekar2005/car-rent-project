import React, { useContext, useEffect, useState } from 'react'
import Styles from './css/dashbordDetails.module.css'
import { AuthContext } from '../context/AuthContext'
import { BookingContext } from '../context/BookingContext';


function DashBordDetails() {

  const { user } = useContext(AuthContext)

  const { booking, setBooking } = useContext(BookingContext)

  const {myBooking} = useContext(BookingContext)
  

  const [dashboardInfo, setDashboardInfo] = useState({
    totalCar: 0,
    totalBooking: 0,
    confirmedBooking: 0,
    pendingBooking: 0
  });

  useEffect(() => {

    if (!user) return;

    fetch(`http://localhost:8585/Car-Rent/DashBordDetalis?dataBaseUser=${user.database}`)
      .then(res => res.json())
      .then(data => {
        setDashboardInfo(data);
      })
      .catch(err => console.error(err));

  }, [user]);

  if (!user) {
    return <p style={{ textAlign: "center" }}>Loading dashboard...</p>;
  }

  return (
    <div className={Styles.hole}>
      <div className={Styles.detail}>
        <div className={Styles.text}>
          <h1>Admin Dashboard</h1>
        </div>
        <div className={Styles.into}>
          <p>Monitor overall platform performance including total cars, bookings, revenue, andrecent activities</p>
        </div>
      </div>
      <div className={Styles.carsinto}>


        {[
          { title: 'Total Cars', value: dashboardInfo.totalCar, icon: '🚗' },
          { title: 'Total Bookings', value: dashboardInfo.totalBooking, icon: '📅' },
          { title: 'Pending', value: dashboardInfo.pendingBooking, icon: '⏳' },
          { title: 'Confirmed', value: dashboardInfo.confirmedBooking, icon: '✅' }
        ].map((item, index) => (
          <div key={index} className={Styles.detailedstructure}>
            <div className={Styles.info}>
              <p>{item.title}</p>
              <h3>{item.value}</h3>
            </div>
            <div className={Styles.icon}>
              <p>{item.icon}</p>
            </div>
          </div>
        ))}
      </div>
      <div className={Styles.recentBooking}>
        <div className={Styles.name}>
          <h3>Recent Booking</h3>
          <p>Last customer booking</p>
        </div>
        


        {myBooking.map((item) => (
          

          <div key={item.bookingId} className={Styles.recentBookedCar}>

            <div className={Styles.logo}>🚗</div>

            <div className={Styles.name_bookedDetail}>
              <h5>{item.carName}</h5>
              <p>{item.bookedDate}</p>
            </div>

            <div className={Styles.prise_status}>
              <span>₹{item.price}</span>
              <p
                style={{
                  backgroundColor: item.status === "confirm" ? "green" : "red",
                  fontWeight: "bold"
                }}
              >
                {item.status}
              </p>
            </div>

          </div>
           
        ))}




      </div>

    </div>
  )
}

export default DashBordDetails
