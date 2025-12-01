import React, { useContext, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaCalendarAlt, FaCar, FaGasPump, FaMapMarkerAlt, FaArrowLeft } from 'react-icons/fa';
import Styles from '../css/bookedCar.module.css';
import { useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { FaCheck, FaTimes } from 'react-icons/fa';
import { BookingContext } from '../context/BookingContext';
import MyBooking from './MyBooking';

function BookedCar() {
    const location = useLocation();
    const navigate = useNavigate();
    const carInfo = location.state;

    const {setMyBooking} = useContext(BookingContext)

    const { user } = useContext(AuthContext)
    const [pickupDate, setPickupDate] = useState("");
    const [returnDate, setReturnDate] = useState("");
    const [showStatus, setShowStatus] = useState(false);

    const handelref = useRef();

    if (!carInfo) {
        return <div>No car information available. Please select a car first.</div>;
    }






    const today = new Date().toISOString().split('T')[0];

    const handleBookNow = () => {
    fetch("http://localhost:8585/Car-Rent/BookedCar", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        carId: carInfo.carId,
        status: "pending",
        carName: carInfo.carName,
        model: carInfo.model,
        location: carInfo.location,
        price: carInfo.price,
        bookedDate: today,
        carType: carInfo.carType,
        image: carInfo.image,
        owner: carInfo.owner,
        dataBase: user.database,
        pickupDate: pickupDate,
        returnDate: returnDate
      })
    })
    .then(res => res.json())
    .then((data) => {
      setShowStatus(true);
        setMyBooking(prev => [...prev, data]);
      setTimeout(() => {
        navigate("/mybooking"); 
      }, 2000);
    })
    .catch(err => console.error(err));
  };

    return (
        <div className={Styles.container}>

            <button className={Styles.backButton} onClick={() => navigate(-1)}>
                <FaArrowLeft /> Back to all cars
            </button>
            {showStatus && (
                <div className={Styles.status}>
                    <FaCheck className={Styles.statusIcon} />
                    <p>Car Booked Successfully</p>
                </div>
            )}

            <div className={Styles.content}>
                <div className={Styles.carImage}>
                    <img src={carInfo.image} alt={carInfo.carName} />
                    <h1 className={Styles.carTitle}>{carInfo.carName}</h1>
                    <p className={Styles.carSubtitle}>{carInfo.type} • {carInfo.fuelType}</p>

                    <div className={Styles.features}>
                        <div className={Styles.feature}>
                            <FaCar /> {carInfo.seater} Seats
                        </div>
                        <div className={Styles.feature}>
                            <FaGasPump /> {carInfo.fuelType}
                        </div>
                        <div className={Styles.feature}>
                            <FaMapMarkerAlt /> {carInfo.location}
                        </div>
                    </div>

                    <div className={Styles.description}>
                        <h3>Description</h3>
                        <p>Experience luxury and performance with this {carInfo.carName}. Perfect for both city driving and long trips, this vehicle offers comfort and style.</p>
                    </div>
                </div>

                <div className={Styles.bookingForm}>
                    <div className={Styles.price}>${carInfo.price}/day</div>

                    <div className={Styles.formGroup}>
                        <label>Pickup Date</label>
                        <div className={Styles.inputGroup}>
                            <FaCalendarAlt />
                            <input type="date" name='pickupDate' placeholder="Pickup Date" value={pickupDate} onChange={(e) => setPickupDate(e.target.value)} />
                        </div>
                    </div>

                    <div className={Styles.formGroup}>
                        <label>Return Date</label>
                        <div className={Styles.inputGroup}>
                            <FaCalendarAlt />
                            <input type="date" placeholder="Return Date" name=' returnDate' value={returnDate} onChange={(e) => setReturnDate(e.target.value)} />
                        </div>
                    </div>

                    <button className={Styles.bookButton} onClick={handleBookNow}>
                        Book Now
                    </button>

                    <p className={Styles.note}>No credit card required to reserve</p>
                </div>
            </div>
        </div>
    );
}

export default BookedCar;