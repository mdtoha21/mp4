'use client';


import Image from "next/image";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
export default function Home() {

  const [city, setCity] = useState('');
  const router = useRouter();


  return (

    <main className="flex flex-col items-center p-10">
      <h1 className="text-3xl font-bold mb-6">🌤️ Weather App</h1>
      
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="border p-2 rounded"
        />
        <button
         onClick={() => {
          if (city.trim()) router.push(`/forecast?city=${city}`);
        }}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Get Forecast
        </button>
      
    </main>




  );
}
