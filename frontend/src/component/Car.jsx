import { GiFuelTank } from "react-icons/gi";
import { IoLocationSharp } from "react-icons/io5";
import { FaCarSide } from "react-icons/fa";
import { TbArmchair } from "react-icons/tb";

import { FaGasPump } from "react-icons/fa";

import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import styles from "../css/car.module.css"
import { useNavigate } from 'react-router-dom';
import { CarContext } from '../context/CarContext';

function Car() {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const { cars } = useContext(CarContext);

  const [popup, setPopup] = useState("");
  var k = 0;

  return (
    <div className={styles.container}>
      
      {/* ⭐ POPUP MESSAGE */}
      {popup && (
        <div className={styles.popup}>
          {popup}
        </div>
      )}

      <div className={styles.heroContent}>
        <h1>Featured Vehicles</h1>
        <p>Explore our selection of premium vehicles available for your next adventure.</p>
      </div>

      <div className={styles.carCollection}>
        {cars.map((carContent) => (
          <div
            key={k++}
            onClick={() => {
              if (!user) {
                navigate("/login");
                return;
              }

              // ⭐ Check Availability
              if (carContent.status !== "available") {
                setPopup("This car is currently not available");
                setTimeout(() => setPopup(""), 2000);
                return;
              }

              navigate("/bookedCar", { state: carContent });
            }}
          >
            <CarCard
              image={carContent.image}
              model={carContent.model}
              available={carContent.status}
              carName={carContent.carName}
              seater={carContent.seater}
              type={carContent.carType}
              fuelType={carContent.fuelType}
              location={carContent.location}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Car;




function CarCard({ image, model, available, carName,  seater, type, fuelType, location }) {
  return (
    <div className={styles.carCard}>
<div
  className={styles.isAvaliable}
  style={{
    backgroundColor: available === "available" ? "" : "red"
  }}
>
  {available}
</div>
      <div className={styles.image}>
        <img src={image} alt={carName} className={styles.carImage} />
      </div>
      <div className={styles.name}>
        <p>{carName}     ({model}) </p>
      </div>
      <div className={styles.internalDetail}>
        <div className={styles.t1}>
          <div className={styles.fun}>
<TbArmchair />
            {seater}
          </div>
          <div className={styles.fun}>
<FaCarSide  />
            {type}
          </div>
        </div>
        <div className={styles.t1}>
          <div className={styles.fun}> 
                <FaGasPump  color="#ff9800" />
            {fuelType}
          </div>
          <div className={styles.fun}>
<IoLocationSharp />            {location}
          </div>
        </div>
      </div>
      <div className={styles.button}>
        <button className={`${styles.butt} butt`}>Book Now</button>
      </div>
    </div>

 
  );
}