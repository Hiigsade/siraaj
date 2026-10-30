import { NextRequest, NextResponse } from 'next/server';
import { normalizePhoneNumber } from '@/lib/phone';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { phone, pin, countryCode } = body;

    if (!phone || !pin) {
      return NextResponse.json(
        { success: false, isAdmin: false, message: 'Fadlan geli taleefanka iyo PIN-ka.' },
        { status: 400 }
      );
    }

    const normalizedPhone = normalizePhoneNumber(phone, countryCode || '+252');
    const cleanPin = String(pin).trim();

    // Server-only environment variables (never exposed in client bundle)
    const adminPhone = process.env.ADMIN_PHONE || '+252638266223';
    const adminPin = process.env.ADMIN_PIN || '2008';

    if (normalizedPhone === adminPhone && cleanPin === adminPin) {
      return NextResponse.json({
        success: true,
        isAdmin: true,
        role: 'teacher',
        redirectUrl: '/teacher/dashboard',
        message: 'Ku soo dhawoow xafiiska maamulka ee Al-Siraaj.',
      });
    }

    return NextResponse.json({
      success: false,
      isAdmin: false,
      message: 'Lama aqoonsan maamul ahaan.',
    });
  } catch (error) {
    console.error('[auth/verify-admin] Error:', error);
    return NextResponse.json(
      { success: false, isAdmin: false, message: 'Khalad ayaa dhacay intii lagu guda jiray xaqiijinta.' },
      { status: 500 }
    );
  }
}
