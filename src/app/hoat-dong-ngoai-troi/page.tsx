import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SocialButtons from "@/components/SocialButtons";
import Scripts from "@/components/Scripts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hoạt động ngoài trời – TRÊN TẦNG MÂY - HOMESTAY & CAMPING & COFFEE",
  description: "Các hoạt động ngoài trời tại Trên Tầng Mây Bảo Lộc: tắm thác, BBQ dưới thác, team building.",
};

const HOAT_DONG = [
  {
    slug: "hoat-dong-o-thac",
    ten: "HOẠT ĐỘNG Ở THÁC",
    thumb: "/thumbs/640x695x1/upload/news/img17325243312101732524359713-8581.jpg",
  },
  {
    slug: "bbq-duoi-thac",
    ten: "BBQ DƯỚI THÁC",
    thumb: "/thumbs/640x695x1/upload/news/z49494971703022ed348e0ab50dc70a8f4555032602ee5-5473.jpg",
  },
  {
    slug: "team-building",
    ten: "TEAM BUILDING",
    thumb: "/thumbs/640x695x1/upload/news/4048712899021104083798051280528011619550501n-6847.jpg",
  },
];

export default function HoatDongNgoaiTroiPage() {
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
              <span>Hoạt động ngoài trời</span>
            </li>
          </ol>
        </div>
      </div>
      <div className="wrap-main w-clear">
        <div className="title-main" style={{ marginBottom: "20px" }}>
          <span>Hoạt động ngoài trời</span>
        </div>
        <div className="content-main">
          <div className="css_flex_baiviet">
            {HOAT_DONG.map((hd) => (
              <a
                key={hd.slug}
                className="newsActivities text-decoration-none w-clear animate__animated animate__delay animate__zoomIn wow"
                href={`/${hd.slug}`}
                title={hd.ten}
              >
                <p className="pic-activities scale-img hover_sang2">
                  <img className="w-100" src={hd.thumb} alt={hd.ten} />
                </p>
                <div className="info-activities">
                  <h3 className="name-activities text-split">{hd.ten}</h3>
                  <span className="view-activities">
                    <i className="fa-regular fa-right-long"></i>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
      <Footer /><SocialButtons /><Scripts />
    </div>
  );
}
