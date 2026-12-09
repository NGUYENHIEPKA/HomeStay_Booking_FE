import { NextRequest, NextResponse } from "next/server";
import { fetchBE, type BEUnitStatus } from "@/lib/be-api";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function calcNights(checkIn: string, checkOut: string): number {
  const a = Date.parse(`${checkIn}T00:00:00Z`);
  const b = Date.parse(`${checkOut}T00:00:00Z`);
  return Math.round((b - a) / 86_400_000);
}

export async function GET(req: NextRequest) {
  const checkIn = req.nextUrl.searchParams.get("check_in") || "";
  const checkOut = req.nextUrl.searchParams.get("check_out") || "";

  if (!DATE_RE.test(checkIn) || !DATE_RE.test(checkOut) || checkOut <= checkIn) {
    return NextResponse.json(
      { ok: false, reason: "bad_date", message: "Ngày nhận và trả phòng chưa hợp lệ." },
      { status: 400 }
    );
  }

  try {
    const res = await fetchBE(
      `/api/public/availability?check_in=${encodeURIComponent(checkIn)}&check_out=${encodeURIComponent(checkOut)}`
    );
    const data = await res.json();

    if (!res.ok || !data?.success) {
      return NextResponse.json(
        { ok: false, message: data?.error || "Chưa tra được phòng trống lúc này." },
        { status: res.status || 500 }
      );
    }

    const rawUnits: BEUnitStatus[] = Array.isArray(data.units)
      ? data.units
      : Array.isArray(data.availableUnits)
        ? data.availableUnits.map((u: BEUnitStatus) => ({ ...u, available: true }))
        : [];

    const units = rawUnits.map((u) => ({
      id: u.id,
      name: u.name,
      available: Boolean(u.available),
      room_type_slug: u.room_type_slug ?? null,
    }));

    const availableCount = units.filter((u) => u.available).length;

    return NextResponse.json({
      ok: true,
      check_in: data.checkIn || checkIn,
      check_out: data.checkOut || checkOut,
      nights: calcNights(checkIn, checkOut),
      available_count: availableCount,
      total: data.totalUnits ?? units.length,
      units,
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Chưa kết nối được hệ thống đặt phòng lúc này." },
      { status: 502 }
    );
  }
}
