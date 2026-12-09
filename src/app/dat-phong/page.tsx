import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SocialButtons from "@/components/SocialButtons";
import Scripts from "@/components/Scripts";
import type { Metadata } from "next";
import Script from "next/script";
import fs from "fs";
import path from "path";

export const metadata: Metadata = {
  title: "Đặt phòng – TRÊN TẦNG MÂY - HOMESTAY & CAMPING & COFFEE",
  description: "Đặt phòng Trên Tầng Mây Bảo Lộc: xem phòng còn trống theo ngày, chọn chỗ ở và gửi yêu cầu. Xác nhận qua Zalo 0862 666 551.",
};

function getContent() {
  try {
    const raw = fs.readFileSync(
      path.join(process.cwd(), "public", "booking", "content.html"),
      "utf-8"
    );
    return raw.replace(/\r\n/g, "\n");
  } catch { return ""; }
}

export default function DatPhongPage() {
  const content = getContent();
  return (
    <div className="wap_main">
      <div className="header2"><Header /></div>
      <div className="breadCrumbs">
        <div className="wrap-content">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <a className="text-decoration-none" href="/"><span>Trang chủ</span></a>
            </li>
            <li className="breadcrumb-item active">
              <span>Đặt phòng</span>
            </li>
          </ol>
        </div>
      </div>
      {/* Load CSS riêng của trang đặt phòng */}
      <link rel="stylesheet" href="/booking/dat-phong.css" />
      <div className="wrap-main w-clear">
        <div dangerouslySetInnerHTML={{ __html: content }} suppressHydrationWarning />
      </div>
      {/* Load JS đặt phòng sau khi trang hydrate */}
      <Script src="/booking/dat-phong.js" strategy="afterInteractive" />
      <Footer /><SocialButtons /><Scripts />
    </div>
  );
}
