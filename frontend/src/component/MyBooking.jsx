import Styles from '../css/myBooking.module.css'
import { useContext } from 'react';
import { BookingContext } from '../context/BookingContext';

function MyBooking() {



    const {myBooking} = useContext(BookingContext)


    
    return (
       <div className={Styles.backgroundcolor}>
          <div className={Styles.myBooking}>
            <div className={Styles.title}>
                <h1>My Booking</h1>
                <p>viwe and manage your all car booking</p>
            </div>
            <div className={Styles.bookingCars}>
                {myBooking.map(booking => (
                    <BookedCar key={booking.bookingId} booking={booking} />
                ))}
            </div>

        </div>
       </div>
    )
}

export default MyBooking

const BookedCar = ({ booking }) => {
    return (
        <div className={Styles.bookedCar}>
            <div className={Styles.carInfo}>
                <div className={Styles.imgg}>
                    <img src={booking.image} alt="car" />
                </div>
                <div className={Styles.imgInfo}>
                    <h3>{booking.carName}</h3>
                    <p>{booking.model} • {booking.type} • {booking.location}</p>
                </div>
            </div>

            <div className={Styles.bookInfo}>
                <div className={Styles.orderDetails}>
                    <div className={Styles.bookInfo1}>
                        <p>Booking #{booking.bookingId}</p>
                        <h4
                            style={{
                                backgroundColor: booking.status === "confirm" ? "green" : "red",
                                color: "white",
                                marginTop: "5px",
                                padding: "6px 12px",
                                borderRadius: "6px",
                                textAlign: "center",
                            }}
                        >
                            {booking.status}
                        </h4>

                    </div>

                    <div className={Styles.bookInfo2}>
                        <p className={Styles.ps}>Rental Period</p>
                        <h4>🗓️ {booking.pickupDate} to {booking.returnDate}</h4>
                    </div>

                    <div className={Styles.bookInfo2}>
                        <p className={Styles.ps}>Pick up Location</p>
                        <h4>📍 {booking.location}</h4>
                    </div>
                </div>

                <div className={Styles.priseDetails}>
                    <p>Total</p>
                    <h1>${booking.price}</h1>
                    <p>booked on {booking.bookedDate}</p>
                </div>
            </div>
        </div>
    );
};
