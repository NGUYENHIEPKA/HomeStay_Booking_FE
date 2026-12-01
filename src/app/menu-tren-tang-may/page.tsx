import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SocialButtons from "@/components/SocialButtons";
import Scripts from "@/components/Scripts";
import type { Metadata } from "next";

import ShareButtons from "@/components/ShareButtons";

export const metadata: Metadata = {
  title: "MENU TRÊN TẦNG MÂY – HOMESTAY & CAMPING & COFFEE",
  description: "Menu ăn uống tại Trên Tầng Mây Bảo Lộc – BBQ tối, ăn sáng, đồ uống và cà phê.",
};

const pageUrl = "https://trentangmay.vn/menu-tren-tang-may";

export default function MenuTrenTangMayPage() {
  return (
    <div className="wap_main">
      <div className="header2"><Header /></div>
      <div className="breadCrumbs">
        <div className="wrap-content">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <a className="text-decoration-none" href="/"><span>Trang chủ</span></a>
            </li>
            <li className="breadcrumb-item">
              <a className="text-decoration-none" href="/menu-am-thuc"><span>Menu ẩm thực</span></a>
            </li>
            <li className="breadcrumb-item active">
              <span>MENU TRÊN TẦNG MÂY</span>
            </li>
          </ol>
        </div>
      </div>
      <div className="wrap-main w-clear">
        <div className="title-main" style={{ marginBottom: "20px" }}>
          <span>MENU TRÊN TẦNG MÂY</span>
        </div>
        <div className="time-main">
          <i className="fas fa-calendar-week"></i>
          <span>Ngày đăng: 03/09/2024</span>
        </div>
        <div className="content-main autoHeight w-clear">
          <p style={{ textAlign: "center" }}>
            <img
              src="/upload/filemanager/files/menu%20m%E1%BB%9Bi.jpg"
              alt="Menu Trên Tầng Mây"
              style={{ maxWidth: "100%", height: "auto", display: "inline-block" }}
            />
          </p>
        </div>

        <ShareButtons />
      </div>
      <Footer /><SocialButtons /><Scripts />
    </div>
  );
}
