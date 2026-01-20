/**
 * Public Candidate Application API
 *
 * Landing page'deki başvuru formu burayı çağırır:
 * - Supabase Auth user oluşturur (email_confirm: true)
 * - profiles tablosunu (role/is_active/application_status) garanti eder
 * - candidate_info tablosuna form bilgilerini yazar
 *
 * Not: Bu route public'tir (middleware proxy.ts zaten /api'yi public kabul ediyor)
 * ve service role key kullanır. Bu yüzden input validasyonu zorunludur.
 */

import { NextRequest, NextResponse } from 'next/server';
import { getAdminClient } from '@/lib/supabase/admin-client';
import { upsertRow } from '@/lib/supabase/helpers';

type VehicleType = 'Araba' | 'Motosiklet' | 'Yok';
type MotoCc = '50cc' | '100cc Üzeri' | '';
type YesNo = 'Evet' | 'Hayır';

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function onlyDigits(s: string) {
  return s.replace(/\D/g, '');
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body = await request.json();

    const fullName = String(body?.fullName ?? '').trim();
    const phone = String(body?.phone ?? '').trim();
    const email = String(body?.email ?? '').trim().toLowerCase();
    const tckn = String(body?.tckn ?? '').trim();
    const city = String(body?.city ?? '').trim();
    const district = String(body?.district ?? '').trim();
    const vehicleType = String(body?.vehicleType ?? '').trim() as VehicleType | '';
    const motoCc = String(body?.motoCc ?? '').trim() as MotoCc;
    const hasCompany = String(body?.hasCompany ?? '').trim() as YesNo | '';
    const hasP1 = String(body?.hasP1 ?? '').trim() as YesNo | '';
    const password = String(body?.password ?? '');

    if (fullName.length < 2) {
      return NextResponse.json({ error: 'Ad Soyad zorunludur' }, { status: 400 });
    }
    if (!isValidEmail(email)) {
      return NextResponse.json({ error: 'Geçerli bir e-posta giriniz' }, { status: 400 });
    }
    if (onlyDigits(phone).length < 10) {
      return NextResponse.json({ error: 'Geçerli bir telefon numarası giriniz' }, { status: 400 });
    }
    if (onlyDigits(tckn).length !== 11) {
      return NextResponse.json({ error: 'T.C. Kimlik No 11 haneli olmalıdır' }, { status: 400 });
    }
    if (!city || city.length < 2) {
      return NextResponse.json({ error: 'İl seçiniz' }, { status: 400 });
    }
    if (!district || district.length < 2) {
      return NextResponse.json({ error: 'İlçe seçiniz' }, { status: 400 });
    }
    if (!['Araba', 'Motosiklet', 'Yok'].includes(vehicleType)) {
      return NextResponse.json({ error: 'Araç türü seçiniz' }, { status: 400 });
    }
    if (vehicleType === 'Motosiklet' && !['50cc', '100cc Üzeri'].includes(motoCc)) {
      return NextResponse.json({ error: 'Motosiklet cc seçiniz' }, { status: 400 });
    }
    if (!['Evet', 'Hayır'].includes(hasCompany)) {
      return NextResponse.json({ error: 'Şirket durumu seçiniz' }, { status: 400 });
    }
    if (!['Evet', 'Hayır'].includes(hasP1)) {
      return NextResponse.json({ error: 'P1 belgesi durumu seçiniz' }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ error: 'Şifre en az 6 karakter olmalıdır' }, { status: 400 });
    }

    const supabaseAdmin = getAdminClient();

    // Auth user oluştur
    const { data: created, error: createError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: {
        full_name: fullName,
        role: 'CANDIDATE',
      },
      app_metadata: {
        role: 'CANDIDATE',
      },
    });

    if (createError || !created?.user) {
      const msg = createError?.message || 'Kullanıcı oluşturulamadı';
      const status = /already|exists/i.test(msg) ? 409 : 400;
      return NextResponse.json({ error: msg }, { status });
    }

    const userId = created.user.id;

    // Trigger profile oluşturur ama biz yine de role/is_active/application_status'u garanti altına alıyoruz.
    await new Promise((r) => setTimeout(r, 400));

    const { error: profileUpsertError } = await upsertRow(
      supabaseAdmin,
      'profiles',
      {
        id: userId,
        full_name: fullName,
        role: 'CANDIDATE',
        middleman_id: null,
        is_active: true,
        application_status: 'NEW_APPLICATION',
      },
      'id'
    );

    if (profileUpsertError) {
      // Rollback
      await supabaseAdmin.auth.admin.deleteUser(userId);
      return NextResponse.json({ error: 'Profil oluşturulamadı' }, { status: 500 });
    }

    const skills = [
      `vehicle:${vehicleType}`,
      vehicleType === 'Motosiklet' && motoCc ? `motoCc:${motoCc}` : null,
      `hasCompany:${hasCompany}`,
      `hasP1:${hasP1}`,
    ].filter(Boolean) as string[];

    const { error: candidateInfoError } = await upsertRow(
      supabaseAdmin,
      'candidate_info',
      {
        profile_id: userId,
        email,
        phone: onlyDigits(phone),
        city,
        district,
        address: null,
        date_of_birth: null,
        national_id: onlyDigits(tckn),
        education_level: null,
        experience_years: 0,
        skills,
        languages: [],
      },
      'profile_id'
    );

    if (candidateInfoError) {
      // candidate_info hatası kritik değil; kullanıcı login olabilsin diye devam ediyoruz.
      // İstersen burada log/telemetry eklenebilir.
    }

    return NextResponse.json({
      success: true,
      userId,
      email,
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Sunucu hatası';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

