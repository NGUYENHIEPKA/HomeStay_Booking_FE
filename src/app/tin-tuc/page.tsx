import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SocialButtons from "@/components/SocialButtons";
import Scripts from "@/components/Scripts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tin tức – TRÊN TẦNG MÂY - HOMESTAY & CAMPING & COFFEE",
  description: "Tin tức về du lịch Bảo Lộc, săn mây, homestay và các hoạt động tại Trên Tầng Mây.",
};

const TIN_TUC = [
  {
    slug: "san-may-bao-loc-nha-go-tren-cay",
    ten: "Săn mây Bảo Lộc ở Trên Tầng Mây: nhà gỗ trên cây bên cây lá đỏ",
    ngay: "13/11/2026",
    mo_ta: "Kinh nghiệm săn mây Bảo Lộc: mây có từ 5h đến 7–8h sáng, mùa đẹp tháng 10 đến tháng 3. Xem clip flycam nhà gỗ trên cây bên cây lá đỏ ở Lộc Thành.",
    thumb: "/tin/san-may-bao-loc-nha-go-tren-cay/card.webp",
  },
  {
    slug: "du-lich-bao-loc-diem-den-lang-man-cho-cap-doi-moi-nhat",
    ten: "Du lịch Bảo Lộc: Điểm Đến Lãng Mạn Cho Cặp Đôi Mới Nhất",
    ngay: "15/07/2025",
    mo_ta: "Khám phá du lịch Bảo Lộc với những điểm đến lãng mạn hàng đầu dành cho cặp đôi. Tận hưởng không gian thơ mộng, khí hậu mát mẻ và trải nghiệm đáng nhớ tại TRÊN TẦNG MÂY.",
    thumb: "/thumbs/450x354x1/upload/news/thac-dambri-1-3020.jpg",
  },
  {
    slug: "homestay-tai-bao-loc-tren-tang-may-noi-khoi-dau-hanh-trinh-nghi-duong",
    ten: "Homestay tại Bảo Lộc – Trên Tầng Mây Nơi Khởi Đầu Hành Trình Nghỉ Dưỡng",
    ngay: "04/03/2025",
    mo_ta: "Homestay tại Bảo Lộc luôn là điểm nhấn của những ai khao khát tìm kiếm không gian nghỉ dưỡng giữa thiên nhiên hoang sơ và tiện nghi hiện đại.",
    thumb: "/thumbs/450x354x1/upload/news/2025024140170279212696331305496259308815708172718n-2580-5970.jpg",
  },
  {
    slug: "bao-loc-co-gi-choi",
    ten: "BẢO LỘC CÓ GÌ CHƠI ?",
    ngay: "25/12/2023",
    mo_ta: "Bảo Lộc (tên cũ là B'lao) là thành phố nhỏ nằm ở phía tây nam tỉnh Lâm Đồng. Không nổi tiếng như Đà Lạt, nhưng Bảo Lộc vẫn là điểm đến được nhiều du khách lựa chọn.",
    thumb: "/thumbs/450x354x1/upload/news/djifly202211170716062511668650455430photo-3470.jpg",
  },
];

export default function TinTucPage() {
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
              <span>Tin tức</span>
            </li>
          </ol>
        </div>
      </div>
      <div className="wrap-main w-clear">
        <div className="title-main" style={{ marginBottom: "20px" }}>
          <span>Tin tức</span>
        </div>
        <div className="content-main">
          <div className="css_flex_baiviet">
            {TIN_TUC.map((tin) => (
              <a
                key={tin.slug}
                className="newsWhyUs text-decoration-none w-clear animate__animated animate__delay animate__zoomIn wow"
                href={`/${tin.slug}`}
                title={tin.ten}
              >
                <p className="pic-news scale-img hover_sang2">
                  <img className="w-100" src={tin.thumb} alt={tin.ten} />
                </p>
                <div className="info-news">
                  <h3 className="name-news text-split">{tin.ten}</h3>
                  <p className="time-news">Ngày đăng: {tin.ngay}</p>
                  <div className="desc-news text-split">{tin.mo_ta}</div>
                  <span className="view-news">Xem thêm <i className="fa-regular fa-right-long"></i></span>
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
