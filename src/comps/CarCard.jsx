import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";

function CarCard({car}) {
  const [popup, setPopup] = useState(false);
  return (
    <div className="relative flex flex-col w-[300px] border rounded-lg p-2 gap-2">
      <p className="text-lg">{car.name}</p>
      <div className="flex justify-between items-center">
        <p>{car.model}</p>
        <p>{car.horsepower}</p>
      </div>
      <div className="flex justify-between items-center">
        <p>{car.color}</p>
        <p>{car.price}</p>
      </div>
      <div className="flex justify-between items-center">
        <button onClick={()=>setPopup(true)} className="px-4 py-2 bg-sky-700 text-white rounded-lg cursor-pointer">
          Details
        </button>
        <button className="px-4 py-2 bg-sky-700 text-white rounded-lg cursor-pointer">
          Purchase
        </button>
      </div>
      {popup && (
          <div className="fixed top-0 bottom-0 left-0 right-0 bg-black/30 flex justify-center items-center">
            <div onClick={() => setPopup(false)} className="fixed top-0 left-0 right-0 bottom-0 z-4"></div>
            <div className="bg-white p-4 w-[400px] flex flex-col z-5 rounded-2xl">
              <p className="text-lg">{car.name}</p>
              <div className="flex justify-between items-center">
                <p>{car.model}</p>
                <p>{car.horsepower}</p>
              </div>
              <div className="flex justify-between items-center">
                <p>{car.color}</p>
                <p>{car.price}</p>
              </div>
              <div className="flex justify-between items-center">
                <p>{car.carType}</p>
                <p>{car.fuelAverage}</p>
              </div>
            </div>
          </div>
      )}
    </div>
  );
}

export default CarCard;

// car type
// fuel average
