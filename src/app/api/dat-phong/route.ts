import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { fetchBE, type BEUnitStatus } from "@/lib/be-api";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Honeypot chống bot
    if (body?.website) {
      return NextResponse.json({ ok: true });
    }

    const checkIn = String(body?.check_in || "").trim();
    const checkOut = String(body?.check_out || "").trim();
    const fullname = String(body?.fullname || "").trim();
    const phone = String(body?.phone || "").trim();
    const note = body?.note ? String(body.note).trim() : null;
    const guests = Math.max(1, parseInt(String(body?.guests || "2"), 10) || 2);
    const selectedNames: string[] = Array.isArray(body?.units)
      ? body.units.map((u: unknown) => String(u).trim()).filter(Boolean)
      : [];

    if (!DATE_RE.test(checkIn) || !DATE_RE.test(checkOut) || checkOut <= checkIn) {
      return NextResponse.json({ ok: false, message: "Ngày nhận/trả phòng không hợp lệ." }, { status: 400 });
    }
    if (!fullname) {
      return NextResponse.json({ ok: false, message: "Vui lòng nhập họ tên." }, { status: 400 });
    }
    if (phone.replace(/\D/g, "").length < 9) {
      return NextResponse.json({ ok: false, message: "Số điện thoại chưa hợp lệ." }, { status: 400 });
    }

    // Lấy danh sách phòng trống từ BE để map tên -> unitIds (UUID)
    const availRes = await fetchBE(
      `/api/public/availability?check_in=${encodeURIComponent(checkIn)}&check_out=${encodeURIComponent(checkOut)}`
    );
    const availData = await availRes.json();
    if (!availRes.ok || !availData?.success) {
      return NextResponse.json(
        { ok: false, message: "Không kiểm tra được phòng trống từ hệ thống." },
        { status: 502 }
      );
    }

    const availableList: BEUnitStatus[] = Array.isArray(availData.availableUnits)
      ? availData.availableUnits
      : [];

    let unitIds: string[] = [];
    if (selectedNames.length > 0) {
      const byName = new Map(availableList.map((u) => [u.name.toLowerCase(), u.id]));
      unitIds = selectedNames
        .map((name) => byName.get(name.toLowerCase()))
        .filter((id): id is string => Boolean(id));

      if (unitIds.length === 0) {
        return NextResponse.json(
          { ok: false, message: "Phòng bạn chọn vừa có người đặt. Vui lòng chọn lại phòng khác." },
          { status: 409 }
        );
      }
    } else if (availableList.length > 0) {
      unitIds = [availableList[0].id];
    } else {
      return NextResponse.json(
        { ok: false, message: "Ngày này hiện đã kín hết phòng." },
        { status: 409 }
      );
    }

    const bookingRes = await fetchBE("/api/integrations/bookings", {
      method: "POST",
      body: JSON.stringify({
        idempotencyKey: randomUUID(),
        guestName: fullname,
        phone,
        checkIn,
        checkOut,
        deposit: 0,
        agreedPrice: 0,
        adults: guests,
        children: 0,
        unitIds,
        note: note ? `[Đặt từ web] ${note}` : "[Đặt từ web]",
        sourceName: "Website",
      }),
    });

    const bookingData = await bookingRes.json();
    if (!bookingRes.ok || !bookingData?.ok) {
      const msg =
        bookingRes.status === 409
          ? "Phòng bạn chọn vừa có người đặt trước. Vui lòng thử chọn lại."
          : bookingData?.error || "Chưa gửi được yêu cầu đặt phòng lúc này.";
      return NextResponse.json({ ok: false, message: msg }, { status: bookingRes.status || 500 });
    }

    return NextResponse.json({
      ok: true,
      booking_id: bookingData.bookingId,
      message: "Đã ghi nhận yêu cầu đặt phòng! Trên Tầng Mây sẽ liên hệ xác nhận sớm nhất.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Lỗi kết nối máy chủ đặt phòng." },
      { status: 500 }
    );
  }
}
