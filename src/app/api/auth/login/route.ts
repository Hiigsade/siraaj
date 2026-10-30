import { NextRequest, NextResponse } from 'next/server';
import { normalizePhoneNumber } from '@/lib/phone';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { phone, pin, countryCode } = body;

    if (!phone || !pin) {
      return NextResponse.json(
        { success: false, message: 'Fadlan geli taleefanka iyo PIN-ka.' },
        { status: 400 }
      );
    }

    const normalizedPhone = normalizePhoneNumber(phone, countryCode || '+252');
    const cleanPin = String(pin).trim();

    // Read Server-only environment variables (NEVER exposed to client)
    const adminPhone = process.env.ADMIN_PHONE || '+252638266223';
    const adminPin = process.env.ADMIN_PIN || '2008';

    // 100% Stealth Admin Verification
    if (normalizedPhone === adminPhone && cleanPin === adminPin) {
      return NextResponse.json({
        success: true,
        role: 'teacher',
        redirectUrl: '/teacher/dashboard',
        message: 'Ku soo dhawoow xafiiska maamulka ee Al-Siraaj.',
      });
    }

    return NextResponse.json({
      success: false,
      isTeacher: false,
      message: 'Xogta lama helin.',
    });
  } catch (error) {
    console.error('[auth/login] Server authentication error:', error);
    return NextResponse.json(
      { success: false, message: 'Khalad ayaa dhacay intii lagu guda jiray xaqiijinta.' },
      { status: 500 }
    );
  }
}
