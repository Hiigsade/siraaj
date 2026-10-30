import { NextResponse } from 'next/server';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export async function GET() {
  const timestamp = new Date().toISOString();

  if (!isSupabaseConfigured() || !supabase) {
    return NextResponse.json({
      ok: true,
      message: 'Keep-alive ping received (Supabase not configured in current environment).',
      timestamp,
    });
  }

  try {
    const { data, error } = await supabase.from('students').select('id').limit(1);

    if (error) {
      console.warn('[keep-alive] Supabase ping warning:', error.message);
      return NextResponse.json(
        {
          ok: false,
          error: error.message,
          timestamp,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: 'Supabase keep-alive query executed successfully.',
      hasData: Boolean(data && data.length > 0),
      timestamp,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unknown error';
    console.error('[keep-alive] Ping error:', msg);
    return NextResponse.json(
      {
        ok: false,
        error: msg,
        timestamp,
      },
      { status: 500 }
    );
  }
}
