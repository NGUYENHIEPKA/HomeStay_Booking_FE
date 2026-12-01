import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SocialButtons from "@/components/SocialButtons";
import Scripts from "@/components/Scripts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dịch vụ – TRÊN TẦNG MÂY - HOMESTAY & CAMPING & COFFEE",
  description: "Các gói combo lưu trú, BBQ, ăn sáng và café sáng săn mây tại Trên Tầng Mây Bảo Lộc.",
};

const DICH_VU = [
  {
    slug: "combo-phong-nha-go-chu-nhat-den-thu-6",
    ten: "COMBO PHÒNG NHÀ GỖ TỪ CHỦ NHẬT ĐẾN THỨ 6",
    mo_ta: "Combo phòng nhà gỗ trên cây. Giá đã gồm: Lưu trú + Set BBQ + Ăn sáng + Café sáng săn mây",
    gia: "800.000đ",
    thumb: "thumbs/500x566x1/upload/news/thiet-ke-chua-co-ten-2-8495.png",
  },
  {
    slug: "combo-phong-nha-go-dem-thu-7-le",
    ten: "COMBO PHÒNG NHÀ GỖ ĐÊM THỨ 7 – LỄ",
    mo_ta: "Combo phòng nhà gỗ trên cây. Giá đã gồm: Lưu trú + Set BBQ + Ăn sáng + Café sáng săn mây",
    gia: "900.000đ",
    thumb: "thumbs/500x566x1/upload/news/img17325166312301732524445616-1625.jpg",
  },
  {
    slug: "combo-phong-don-chu-nhat-den-thu-6",
    ten: "COMBO PHÒNG ĐƠN TỪ CHỦ NHẬT ĐẾN THỨ 6",
    mo_ta: "Phòng đơn với 2 ban công, WC riêng, máy lạnh. Giá đã gồm: Lưu trú + Set BBQ + Ăn sáng + Café sáng săn mây",
    gia: "900.000đ",
    thumb: "thumbs/500x566x1/upload/news/img17198108921031719811011014-9345.jpg",
  },
  {
    slug: "combo-phong-don-dem-thu-7-le",
    ten: "COMBO PHÒNG ĐƠN ĐÊM THỨ 7 – LỄ",
    mo_ta: "Phòng đơn với 2 ban công, WC riêng, máy lạnh. Giá đã gồm: Lưu trú + Set BBQ + Ăn sáng + Café sáng săn mây",
    gia: "1.000.000đ",
    thumb: "thumbs/500x566x1/upload/news/img17032421658041703242304031-3547.jpg",
  },
  {
    slug: "bungalow-combo-4-5-nguoi-chu-nhat-thu-6",
    ten: "BUNGALOW COMBO 4-5 NGƯỜI CHỦ NHẬT - THỨ 6",
    mo_ta: "Bungalow nguyên căn 2 phòng ngủ. Giá đã gồm: Lưu trú + Set BBQ + Ăn sáng + Café sáng săn mây",
    gia: "800.000đ",
    thumb: "thumbs/500x566x1/upload/news/fbimg1698647495498-4171.jpg",
  },
  {
    slug: "bungalow-combo-4-5-nguoi-dem-thu-7-le",
    ten: "BUNGALOW COMBO 4-5 NGƯỜI ĐÊM THỨ 7 – LỄ",
    mo_ta: "Bungalow nguyên căn 2 phòng ngủ. Giá đã gồm: Lưu trú + Set BBQ + Ăn sáng + Café sáng săn mây",
    gia: "900.000đ",
    thumb: "thumbs/500x566x1/upload/news/fbimg1698647495498-4171.jpg",
  },
  {
    slug: "bungalow-combo-6-8-nguoi-chu-nhat-den-thu-6",
    ten: "BUNGALOW COMBO 6-8 NGƯỜI TỪ CHỦ NHẬT ĐẾN THỨ 6",
    mo_ta: "Bungalow nguyên căn cho nhóm lớn. Giá đã gồm: Lưu trú + Set BBQ + Ăn sáng + Café sáng săn mây",
    gia: "700.000đ",
    thumb: "thumbs/500x566x1/upload/news/fbimg1698647495498-4171.jpg",
  },
  {
    slug: "bungalow-combo-6-8-nguoi-dem-thu-7-le",
    ten: "BUNGALOW COMBO 6-8 NGƯỜI ĐÊM THỨ 7 – LỄ",
    mo_ta: "Bungalow nguyên căn cho nhóm lớn. Giá đã gồm: Lưu trú + Set BBQ + Ăn sáng + Café sáng săn mây",
    gia: "800.000đ",
    thumb: "thumbs/500x566x1/upload/news/fbimg1698647495498-4171.jpg",
  },
];

export default function DichVuPage() {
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
              <span>Dịch vụ</span>
            </li>
          </ol>
        </div>
      </div>
      <div className="wrap-main w-clear">
        <div className="title-main" style={{ marginBottom: "20px" }}>
          <span>Dịch vụ</span>
        </div>
        <div className="content-main">
          <div className="css_flex_baiviet">
            {DICH_VU.map((dv) => (
              <a
                key={dv.slug}
                className="newsService text-decoration-none animate__animated animate__delay animate__zoomIn wow"
                href={`/${dv.slug}`}
                title={dv.ten}
              >
                <p className="pic-service scale-img hover_sang2">
                  <img
                    src={`/${dv.thumb}`}
                    alt={dv.ten}
                    className="w-100"
                  />
                </p>
                <div className="info-service">
                  <h3 className="name-service text-split">{dv.ten}</h3>
                  <div className="desc-service text-split">{dv.mo_ta}</div>
                  <span className="price-service">Chỉ từ <b>{dv.gia}</b>/người</span>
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
