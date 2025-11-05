'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [city, setCity] = useState('');
  const router = useRouter();

  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold mb-4">Weather App</h1>
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city"
        className="border p-2 mr-2"
      />
      <button
        className="bg-blue-500 text-white p-2 rounded"
        onClick={() => router.push(`/forecast/${city}`)}
      >
        Get Forecast
      </button>
    </main>
  );
}
