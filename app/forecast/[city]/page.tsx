'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

export default function ForecastPage() {
  const params = useParams();
  let cityParam = params.city;


  const city =
    typeof cityParam === 'string' ? cityParam : cityParam?.[0] || 'New York';

  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch(`/api/weather?city=${city}`)
      .then((res) => res.json())
      .then((json) => setData(json));
  }, [city]);

  if (!data) return <p className="p-10">Loading...</p>;

  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold mb-4">
        Weather in {decodeURIComponent(city)}
      </h1>
      <ul>
        {data.days?.slice(0, 5).map((day: any) => (
          <li key={day.datetime}>
            {day.datetime}: {day.conditions}, {day.temp}°C
          </li>
        ))}
      </ul>
    </main>
  );
}

