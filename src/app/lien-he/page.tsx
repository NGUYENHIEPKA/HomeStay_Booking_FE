import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SocialButtons from "@/components/SocialButtons";
import Scripts from "@/components/Scripts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Liên hệ – TRÊN TẦNG MÂY - HOMESTAY & CAMPING & COFFEE",
  description: "Liên hệ với Trên Tầng Mây Homestay Bảo Lộc: 0862 666 551 – booking@trentangmay.vn – Thôn 16, Xã Lộc Thành, Bảo Lâm, Lâm Đồng.",
};

export default function LienHePage() {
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
              <span>Liên hệ</span>
            </li>
          </ol>
        </div>
      </div>
      <div className="wrap-main w-clear">
        <div className="title-main" style={{ marginBottom: "20px" }}>
          <span>Liên hệ</span>
        </div>
        <div className="contact-article">
          <div className="row">
            {/* Thông tin liên hệ */}
            <div className="contact-text col-lg-6" style={{ color: "#fff" }}>
              <h2><strong><span style={{ color: "#ffcc99", fontFamily: "Arial,Helvetica,sans-serif", fontSize: "20px" }}>TRÊN TẦNG MÂY - HOMESTAY &amp; CAMPING &amp; COFFEE</span></strong></h2>
              <p><span style={{ fontSize: "16px" }}><span style={{ fontFamily: "Arial,Helvetica,sans-serif" }}>Địa chỉ: </span>Thôn 16, Xã Lộc Thành, Bảo Lâm, Lâm Đồng</span></p>
              <p><span style={{ fontSize: "16px" }}><span style={{ fontFamily: "Arial,Helvetica,sans-serif" }}>Sđt: </span><a href="tel:0862666551" style={{ color: "#0dcaf0" }}>0862 666 551</a></span></p>
              <p><span style={{ fontSize: "16px" }}><span style={{ fontFamily: "Arial,Helvetica,sans-serif" }}>Email: </span><a href="mailto:booking@trentangmay.vn" style={{ color: "#0dcaf0" }}>booking@trentangmay.vn</a></span></p>
              <p><span style={{ fontSize: "16px" }}><span style={{ fontFamily: "Arial,Helvetica,sans-serif" }}>Website: </span><a href="/" style={{ color: "#0dcaf0" }}>trentangmay.com</a></span></p>
            </div>

            {/* Form liên hệ */}
            <form className="contact-form col-lg-6" id="form-contact">
              <div className="form-row">
                <div className="contact-input col-sm-6">
                  <input type="text" className="form-control text-sm" placeholder="Họ tên" required />
                </div>
                <div className="contact-input col-sm-6">
                  <input type="number" className="form-control text-sm" placeholder="Số điện thoại" required />
                </div>
              </div>
              <div className="form-row">
                <div className="contact-input col-sm-6">
                  <input type="text" className="form-control text-sm" placeholder="Địa chỉ" />
                </div>
                <div className="contact-input col-sm-6">
                  <input type="email" className="form-control text-sm" placeholder="Email" />
                </div>
              </div>
              <div className="contact-input">
                <input type="text" className="form-control text-sm" placeholder="Chủ đề" required />
              </div>
              <div className="contact-input">
                <textarea className="form-control text-sm" placeholder="Nội dung" rows={5}></textarea>
              </div>
              <a
                href="https://zalo.me/0862666551"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary mr-2"
                style={{ display: "inline-block", marginRight: "8px" }}
              >
                Nhắn Zalo
              </a>
              <a
                href="mailto:booking@trentangmay.vn"
                className="btn btn-secondary"
              >
                Gửi Email
              </a>
            </form>
          </div>

          {/* Bản đồ */}
          <div className="contact-map" style={{ marginTop: "24px" }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3909.890576490738!2d107.81368697584466!3d11.487817845667951!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31740995f94c7565%3A0xb936990f91106289!2zVHLDqm4gVOG6p25nIE3DonkgSG9tZXN0YXkgLSBDYW1waW5nICYgQ29mZmVl!5e0!3m2!1svi!2s!4v1796027342646!5m2!1svi!2s"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            ></iframe>
          </div>
        </div>
      </div>
      <Footer /><SocialButtons /><Scripts />
    </div>
  );
}
