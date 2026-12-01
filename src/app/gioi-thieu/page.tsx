import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SocialButtons from "@/components/SocialButtons";
import Scripts from "@/components/Scripts";
import type { Metadata } from "next";

import ShareButtons from "@/components/ShareButtons";

export const metadata: Metadata = {
  title: "Giới thiệu – TRÊN TẦNG MÂY - HOMESTAY & CAMPING & COFFEE",
  description: "TRÊN TẦNG MÂY - Sảnh đón mây trong lòng Bảo Lộc, Lâm Đồng - là điểm đến tuyệt vời cho những ai yêu thích sự gần gũi với thiên nhiên.",
};

const pageUrl = "https://trentangmay.vn/gioi-thieu";
const title = "TRÊN TẦNG MÂY";

const content = `<p><span style="font-size:16px;"><span style="font-family:Arial,Helvetica,sans-serif;"><strong>TRÊN TẦNG MÂY</strong> - Sảnh đón mây trong lòng Bảo Lộc, Lâm Đồng - là điểm đến tuyệt vời cho những ai yêu thích sự gần gũi với thiên nhiên và muốn trải nghiệm không gian Homestay - Camping và thưởng thức cà phê tại một địa điểm độc đáo.</span></span><br />
<span style="font-size:16px;"><span style="font-family:Arial,Helvetica,sans-serif;"><strong>Trên Tầng Mây</strong> nằm tại vùng núi Bảo Lộc, Lâm Đồng, nổi bật với khung cảnh thiên nhiên tuyệt vời. Từ đây, du khách có thể chiêm ngưỡng tầm nhìn bao quát đồi núi xanh ngắt, mây trôi lững lờ và không khí xe lạnh, trong lành của vùng cao nguyên.</span></span></p>

<h2><span style="color:#ffcc99;"><span style="font-size:20px;"><span style="font-family:Arial,Helvetica,sans-serif;"><strong>Dịch vụ Homestay &amp; Camping &amp; Coffee tại Bảo Lộc, Lâm Đồng</strong></span></span></span><br />
<span style="font-size:16px;"><span style="font-family:Arial,Helvetica,sans-serif;"><strong>Trên Tầng Mây</strong> cung cấp dịch vụ homestay với các căn phòng và nhà sưu tập mang đậm vẻ đẹp bản sắc vùng miền. Du khách có thể lựa chọn trải nghiệm ở nhà sàn truyền thống hay các khu chỗ trại để cắm trại, đều được thiết kế để tận hưởng không gian tự nhiên.</span></span></h2>

<p><span style="font-size:16px;"><span style="font-family:Arial,Helvetica,sans-serif;">Không chỉ là điểm đến cho những ai yêu thích thiên nhiên, <strong>Trên Tầng Mây</strong> còn là nơi cung cấp dịch vụ tận hưởng cà phê ngon miệng và săn view mây mộng mơ. Quán cà phê tại đây không chỉ mang đậm bản sắc văn hóa vùng miền mà còn tạo ra không gian yên bình giữa thiên nhiên để du khách thưởng thức những tách cà phê tinh tế.</span></span><br />
<span style="font-size:16px;"><span style="font-family:Arial,Helvetica,sans-serif;">Một điểm thu hút nữa tại <strong>Trên Tầng Mây</strong> chính là giá cả hợp lý. Dịch vụ Homestay, Camping và Cà phê tại đây mang đến trải nghiệm tuyệt vời với mức giá phù hợp với đa dạng ngân sách của du khách.</span></span></p>

<h2><span style="font-size:20px;"><span style="font-family:Arial,Helvetica,sans-serif;"><strong><span style="color:#ffcc99;">Địa Điểm Tổ Chức Các Hoạt Động Ngoài Trời Hợp Lý!</span></strong></span></span><br />
<span style="font-size:16px;"><span style="font-family:Arial,Helvetica,sans-serif;">Nơi đây không chỉ là nơi lưu trú mà còn là điểm đến cho các hoạt động ngoại trời thú vị. Du khách có thể tham gia các hoạt động như tắm thác, khám phá thiên nhiên xung quanh, khám phá các bản sắc dân tộc, hoặc thư giãn với các trò chơi như cắm trại, nấu ăn ngoài trời, và hòa mình vào các buổi giao lưu văn hóa địa phương.</span></span></h2>

<p><span style="font-size:16px;"><span style="font-family:Arial,Helvetica,sans-serif;"><strong>Trên Tầng Mây</strong> không chỉ là một điểm đến lý tưởng cho những ai muốn trốn khỏi thành phố để tận hưởng không gian núi rừng, mây trời và hoạt động ngoại trời, mà còn là nơi lý tưởng để thưởng thức cà phê và trải nghiệm độc đáo của vùng đất Bảo Lộc, Lâm Đồng. Đây thực sự là một trải nghiệm không thể bỏ qua đối với những người yêu thiên nhiên và muốn tìm kiếm sự thư giãn trong không gian gần gũi với tự nhiên.</span></span></p>

<p><span style="font-size:16px;"><span style="font-family:Arial,Helvetica,sans-serif;">Nhớ lưu ý liên hệ trước khi đến để đặt chỗ và có trải nghiệm tốt nhất tại <strong>Trên Tầng Mây</strong>!</span></span></p>

<h2><span style="font-size:20px;"><span style="font-family:Arial,Helvetica,sans-serif;"><strong><span style="color:#ffcc99;">TRÊN TẦNG MÂY - HOMESTAY &amp; CAMPING &amp; COFFEE BẢO LỘC, LÂM ĐỒNG</span></strong></span></span></h2>

<p><span style="font-size:16px;"><span style="font-family:Arial,Helvetica,sans-serif;">Địa chỉ: </span>Thôn 16, Xã Lộc Thành, Bảo Lâm, Lâm Đồng</span></p>
<p><span style="font-size:16px;"><span style="font-family:Arial,Helvetica,sans-serif;">Sđt: </span><a href="tel:0862666551" style="color:#0dcaf0;">0862 666 551</a></span></p>
<p><span style="font-size:16px;"><span style="font-family:Arial,Helvetica,sans-serif;">Email: </span><a href="mailto:booking@trentangmay.vn" style="color:#0dcaf0;">booking@trentangmay.vn</a></span></p>
<p><span style="font-size:16px;"><span style="font-family:Arial,Helvetica,sans-serif;">Website: </span><a href="/" style="color:#0dcaf0;">trentangmay.com</a></span></p>`;

export default function GioiThieuPage() {
  return (
    <div className="wap_main">
      <div className="header2"><Header /></div>
      <div className="breadCrumbs" style={{ marginBottom: "20px" }}>
        <div className="wrap-content">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <a className="text-decoration-none" href="/"><span>Trang chủ</span></a>
            </li>
            <li className="breadcrumb-item active">
              <span>Giới thiệu</span>
            </li>
          </ol>
        </div>
      </div>
      <div className="wrap-main w-clear">
        <div className="title-main" style={{ marginBottom: "20px" }}>
          <span>{title}</span>
        </div>
        <div className="content-main autoHeight w-clear"
          dangerouslySetInnerHTML={{ __html: content }}
        />

        <ShareButtons />
      </div>
      <Footer /><SocialButtons /><Scripts />
    </div>
  );
}
