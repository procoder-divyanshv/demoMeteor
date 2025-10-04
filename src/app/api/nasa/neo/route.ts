import { NextResponse } from 'next/server';

// Basic proxy/stub for NASA NeoWs - replace with real API + key as needed
export async function GET() {
  try {
    // Example: Use sample NEO data (limited fields) for demo purposes
    const sample = {
      items: [
        { id: '2000433', name: 'Eros', is_potentially_hazardous_asteroid: false, close_approach_data: [{ close_approach_date_full: new Date().toISOString() }] },
        { id: '101955', name: 'Bennu', is_potentially_hazardous_asteroid: true, close_approach_data: [{ close_approach_date_full: new Date().toISOString() }] },
        { id: '25143', name: 'Itokawa', is_potentially_hazardous_asteroid: false, close_approach_data: [{ close_approach_date_full: new Date().toISOString() }] },
      ],
    };

    return NextResponse.json(sample, { status: 200 });
  } catch (e) {
    return NextResponse.json({ items: [] }, { status: 200 });
  }
}
