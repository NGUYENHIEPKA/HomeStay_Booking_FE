import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SocialButtons from "@/components/SocialButtons";
import Scripts from "@/components/Scripts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menu ẩm thực – TRÊN TẦNG MÂY - HOMESTAY & CAMPING & COFFEE",
  description: "Menu ẩm thực tại Trên Tầng Mây – BBQ, ăn sáng và đồ uống tại Bảo Lộc, Lâm Đồng.",
};

export default function MenuAmThucPage() {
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
              <span>Menu ẩm thực</span>
            </li>
          </ol>
        </div>
      </div>
      <div className="wrap-main w-clear">
        <div className="title-main" style={{ marginBottom: "20px" }}>
          <span>Menu ẩm thực</span>
        </div>
        <div className="content-main">
          <div className="css_flex_baiviet css_baiviet_ngang">
            <a className="news text-decoration-none w-clear animate__animated animate__delay animate__zoomIn wow"
              href="/menu-tren-tang-may" title="MENU TRÊN TẦNG MÂY">
              <p className="pic-news scale-img hover_sang2">
                <img className="w-100" src="/thumbs/355x266x1/upload/news/menu-moi-4684.jpg" alt="MENU TRÊN TẦNG MÂY" />
              </p>
              <div className="info-news">
                <h3 className="name-news text-split">MENU TRÊN TẦNG MÂY</h3>
                <p className="time-news">Ngày đăng: 03/09/2024</p>
                <span className="view-news">Xem thêm <i className="fa-regular fa-right-long"></i></span>
              </div>
            </a>
          </div>
        </div>
      </div>
      <Footer /><SocialButtons /><Scripts />
    </div>
  );
}
