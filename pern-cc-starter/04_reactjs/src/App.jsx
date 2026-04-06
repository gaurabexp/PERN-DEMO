import React, { useState, useEffect } from 'react'

import Car from './components/car'
// rafc   create a new react function
const App = () => {
  const [cars, setcars] =  useState([]);

  useEffect(() => {
    fetch('api/v1/cars')
    .then(res => res.json())
    .then(data => setcars(data))
    .catch(err => console.log(err))

  }, []);
  console.log(cars);
  
  return (
    <div>
      <h1>Welcome to the program</h1>

      <ul>
        {cars.map(car => (
          <Car key={car.id} {...car} />
          ))}
      </ul>
    </div>
  )
}

export default App
