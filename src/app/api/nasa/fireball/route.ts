import { NextResponse } from 'next/server';

// Basic stub for NASA fireball data - replace with real CNEOS Fireball API
export async function GET() {
  try {
    const sample = {
      items: [
        { latitude: '34.05', longitude: '-118.25', energy: '2.1', date: new Date().toISOString() },
        { latitude: '40.71', longitude: '-74.00', energy: '0.8', date: new Date().toISOString() },
        { latitude: '35.68', longitude: '139.69', energy: '1.2', date: new Date().toISOString() },
      ],
    };

    return NextResponse.json(sample, { status: 200 });
  } catch (e) {
    return NextResponse.json({ items: [] }, { status: 200 });
  }
}
