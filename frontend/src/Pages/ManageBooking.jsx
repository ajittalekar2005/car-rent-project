import React, { useContext, useEffect, useState } from 'react';
import Styles from './css/manageBooking.module.css';
import { FaCheck, FaTimes } from 'react-icons/fa';
import { AuthContext } from '../context/AuthContext';
import { BookingContext } from '../context/BookingContext';

function ManageBooking() {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);

 const {myBooking,setMyBooking  } = useContext(BookingContext)

  

const handleConfirm = async (bookingId) => {
  if (!user || !user.database) return;

  await fetch(
    `http://localhost:8585/Car-Rent/ManageBooking?dataBaseUser=${user.database}&action=confirm&carId=${bookingId}`
  );

    setMyBooking(prev =>
          prev.map(item => {
           if (item.dataBase === user.database && item.bookingId === bookingId) {
              return {
                ...item,
               status: "confirm"
            };
        }
        return item;
      })
    );
};

const handleCancel = async (bookingId) => {
  if (!user || !user.database) return;

  await fetch(
    `http://localhost:8585/Car-Rent/ManageBooking?dataBaseUser=${user.database}&action=cancel&carId=${bookingId}`
  );

  setMyBooking(prev =>
    prev.filter(item =>
      !(item.dataBase === user.database && item.bookingId === bookingId)
    )
  );


  
};



  if (!user) {
    return <p style={{ textAlign: "center" }}>Loading user...</p>;
  }

  return (
    <div className={Styles.manageBooking}>
      <div className={Styles.hero}>
        <h1>Manage Bookings</h1>
        <p>View and manage all customer bookings, update status, and handle special requests.</p>
      </div>

      {loading && <p style={{ textAlign: "center" }}>Loading...</p>}

      <div className={Styles.bookings}>
        <div className={Styles.tableContainer}>
          <table className={Styles.bookingTable}>
            <thead>
              <tr>
                <th>Car</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {myBooking.map((booking) => (
                <tr key={booking.bookingId}>
                  <td className={Styles.carInfo}>
                    <div className={Styles.carImage}>
                      <img src={booking.image} alt={booking.carName} />
                    </div>
                    <div>
                      <div className={Styles.carName}>{booking.carName}</div>
                      <div className={Styles.carType}>{booking.carType}</div>
                    </div>
                  </td>
                  <td>{booking.owner}</td>
                  <td>{booking.pickupDate}</td>
                  <td>{booking.price}</td>
                  <td>
                    <span
                      className={`${Styles.status} ${Styles[booking.status?.toLowerCase()] || ""}`}
                    >
                      {booking.status}
                    </span>
                  </td>
                  <td>
                    <div className={Styles.actions}>
                      <button
                        className={`${Styles.actionBtn} ${Styles.approveBtn}`}
                        onClick={() => handleConfirm(booking.bookingId)}
                      >
                        <FaCheck />
                      </button>
                      <button
                        className={`${Styles.actionBtn} ${Styles.rejectBtn}`}
                        onClick={() => handleCancel(booking.bookingId)}
                      >
                        <FaTimes />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {myBooking.length === 0 && !loading && (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center", padding: "1rem" }}>
                    No bookings found.
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ManageBooking;
