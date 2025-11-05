import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const city = url.searchParams.get('city') || 'Boston';

  const apiKey = process.env.WEATHER_API_KEY;
  if (!apiKey) return NextResponse.json({ error: 'Missing API key' }, { status: 500 });

  const endpoint = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=metric&key=${apiKey}&contentType=json`;

  const res = await fetch(endpoint);
  const data = await res.json();

  return NextResponse.json(data);
}
