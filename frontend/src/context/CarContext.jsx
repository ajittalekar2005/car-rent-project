import { createContext, useState, useEffect } from "react";

export const CarContext = createContext();

export function CarProvider({ children }) {
  const [cars, setCars] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!loaded) {
      fetch("http://localhost:8585/Car-Rent/DisplayCar")
        .then((res) => res.json())
        .then((data) => {
          setCars(data);
          setLoaded(true);
        })
        .catch((err) => console.log(err));
    }
  }, [loaded]);


  return (
    <CarContext.Provider value={{ cars, setCars }}>
      {children}
    </CarContext.Provider>
  );
}
