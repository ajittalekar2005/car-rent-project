import React, { useContext, useEffect, useState } from 'react';
import Styles from './css/manageCar.module.css';
import { FaEdit, FaTrash, FaEye } from 'react-icons/fa';
import carImg from '../images/image1.png'
import { AuthContext } from '../context/AuthContext';
import { data } from 'react-router-dom';
import { useRef } from 'react';
import { CarContext } from '../context/CarContext';




function ManageCar() {

  const {cars} = useContext(CarContext)
  const { user } = useContext(AuthContext)
  const [car, setCar] = useState([])
  const [refresh, setRefresh] = useState(false)
  const [action, setAction] = useState("");
  const [carId, setCarId] = useState(0);
  const [loading ,setLoding] = useState(false)
  const [trigger , setTrigger] = useState(0)

  const {setCars} = useContext(CarContext)

  const getCar = () => {
    if (!user || !user.database) return;
      setLoding(true)
       fetch(`http://localhost:8585/Car-Rent/ManageCar?dataBaseUser=${user.database}&action=${"not"}&carId=${0}`)
      .then(res => res.json())
      .then(data => {
        setCar(data);
      })
      .catch(err => console.log(err)
      .finally(()=>{
        setLoding(false)
      })
    );
      
  }


  useEffect(() => {
     if (!user || !user.database) return;

    getCar()

  }, [user, trigger]);



  const changeStatus = async (id) => {
    
  if (!user || !user.database) return;
      await fetch(`http://localhost:8585/Car-Rent/ManageCar?dataBaseUser=${user.database}&action=${"status"}&carId=${id}`);

      setTrigger((pre)=>pre+1)
       setCars(prev =>
          prev.map(car => {
           if (Number(car.carId) === Number(id) && car.owner === user.database) {
              return {
                ...car,
               status: car.status === "available" ? "unavailable" : "available"
            };
        }
        return car;
      })
    );
      
  }

  const deleteCar = async(id) => {
      if (!user || !user.database) return;
     await fetch(`http://localhost:8585/Car-Rent/ManageCar?dataBaseUser=${user.database}&action=${"delete"}&carId=${id}`);

    setTrigger((pre)=>pre+1)
     setCars(prev =>
      prev.filter(car =>
        !(Number(car.carId) === Number(id) && car.owner === user.database)
      )
    );    
  }




  return (
    <div className={Styles.manageCar}>
      <div className={Styles.hero}>
        <h1>Manage Car</h1>
        <p>View all listed cars, update their details, or remove them from the booking platform.</p>
      </div>

     {/* {loading && <p style={{ textAlign: "center" }}>Loading...</p>} */}

      <div className={Styles.cars}>
        <div className={Styles.tableContainer}>
          <table className={Styles.carTable}>
            <thead>
              <tr>
                <th>Car</th>
                <th>Category</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {car.map((car) => (
                <tr key={car.carId}>
                  <td className={Styles.carInfo}>
                    <div className={Styles.carImage}><img src={car.image} alt="rental cr image" /></div>
                    <div>
                      <div className={Styles.carName}>{car.carName}</div>
                      <div className={Styles.carDetails}>{car.seater}{car.carType}</div>
                    </div>
                  </td>
                  <td>{"SUV"}</td>
                  <td>$ {car.price}</td>
                  <td>
                    <span className={`${Styles.status} ${car.status === 'available' ? Styles.available : ''}`}>
                      {car.status}
                    </span>
                  </td>
                  <td>
                    <div className={Styles.actions}>
                      <button className={Styles.editBtn} onClick={() => changeStatus(car.carId)} > <FaEye /></button>
                      <button className={Styles.deleteBtn} onClick={() => deleteCar(car.carId)}><FaTrash /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ManageCar;
