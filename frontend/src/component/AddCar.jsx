import React, { useState, useRef, useContext } from 'react';
import styles from '../css/addCar.module.css';
import { AuthContext } from '../context/AuthContext';
import { CarContext } from '../context/CarContext';
import { useNavigate } from 'react-router-dom';
import { MdDirectionsCar } from "react-icons/md";

function AddCar() {
    const [selectedImage, setSelectedImage] = useState(null);
    const fileInputRef = useRef(null);
    const { user } = useContext(AuthContext);
    const { setCars } = useContext(CarContext);
    const navigate = useNavigate();

    const [showStatus, setShowStatus] = useState(false);

    const [carData, setCarData] = useState({
        carName: '',
        model: '',
        carType: '',
        seater: 4,
        fuelType: '',
        location: '',
        price: '',
        description: '',
        image: null
    });

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setCarData(prev => ({
                ...prev,
                image: file
            }));
            setSelectedImage(URL.createObjectURL(file));
        }
    };

    const handleImageClick = () => {
        fileInputRef.current.click();
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCarData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const passData = async (e) => {
        e.preventDefault(); // ❗ stop full page reload

        if (!user) {
            navigate("/login");
            return;
        }

        try {
            const formData = new FormData();
            formData.append("carName", carData.carName);
            formData.append("model", carData.model);
            formData.append("carType", carData.carType);
            formData.append("seater", carData.seater);
            formData.append("fuelType", carData.fuelType);
            formData.append("location", carData.location);
            formData.append("price", carData.price);
            formData.append("databaseUser", user.database);
            formData.append("description", carData.description);
            formData.append("image", carData.image);

            const response = await fetch("http://localhost:8585/Car-Rent/StoreCar", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            setShowStatus(true);
            setCars(prev => [...prev, data]);

            setTimeout(() => {
                navigate("/car");
            }, 2000);

        } catch (error) {
            console.error("❌ Error submitting data:", error);
        }
    };

    return (
        <div className={styles.addCar}>

            <div className={styles.heroSection}>
                <h1>Clean & Corporate</h1>
                <p>Add car for renting</p>
            </div>

            {showStatus && (
                <div className={styles.status}>
                    <MdDirectionsCar className={styles.statusIcon} />
                    <p>Car Added Successfully</p>
                </div>
            )}

            <form
                onSubmit={passData}
                className={styles.rap}
                encType="multipart/form-data"   // ⭐ Prevent page refresh
                method="POST"
            >

                <div className={styles.drap}>

                    <div className={styles.right}>
                        <input
                            type="text"
                            name="carName"
                            placeholder="Car Name (Maruti Suzuki Swift)"
                            value={carData.carName}
                            onChange={handleChange}
                            className={styles.carFild}
                        />

                        <input
                            type="text"
                            name="model"
                            placeholder="Car Model (Swift)"
                            value={carData.model}
                            onChange={handleChange}
                            className={styles.carFild}
                        />

                        <input
                            type="text"
                            name="carType"
                            placeholder="Car Type (SUV/Sedan)"
                            value={carData.carType}
                            onChange={handleChange}
                            className={styles.carFild}
                        />

                        <input
                            type="number"
                            name="seater"
                            value={carData.seater}
                            onChange={handleChange}
                            className={styles.carFild}
                        />

                        <input
                            type="text"
                            name="fuelType"
                            placeholder="Fuel Type (Petrol/Diesel)"
                            value={carData.fuelType}
                            onChange={handleChange}
                            className={styles.carFild}
                        />

                        <input
                            type="text"
                            name="location"
                            placeholder="Location (Mumbai)"
                            value={carData.location}
                            onChange={handleChange}
                            className={styles.carFild}
                        />

                        <input
                            type="number"
                            name="price"
                            placeholder="Car Price (1000)"
                            value={carData.price}
                            onChange={handleChange}
                            className={styles.carFild}
                        />
                    </div>

                    <div className={styles.left}>
                        <div className={styles.images}>
                            <input
                                type="file"
                                ref={fileInputRef}
                                accept="image/*"
                                onChange={handleImageChange}
                                className={styles.fileInput}
                            />

                            <div className={styles.imageContainer} onClick={handleImageClick}>
                                {selectedImage ? (
                                    <img src={selectedImage} alt="Selected" className={styles.imagePreview} />
                                ) : (
                                    <div className={styles.uploadPlaceholder}>
                                        <span className={styles.plusIcon}>+</span>
                                        <p>Click to upload car image</p>
                                    </div>
                                )}
                            </div>

                            <button
                                type="button"
                                onClick={handleImageClick}
                                className={styles.uploadButton}
                            >
                                {selectedImage ? "Change Image" : "Upload Image"}
                            </button>
                        </div>

                        <textarea
                            name="description"
                            placeholder="Car Description"
                            value={carData.description}
                            onChange={handleChange}
                            className={styles.descriptionTextarea}
                        ></textarea>
                    </div>

                </div>

                <button type="submit" className={styles.addCarButton}>
                    Add Car
                </button>

            </form>

        </div>
    );
}

export default AddCar;
