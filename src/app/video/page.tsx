import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SocialButtons from "@/components/SocialButtons";
import Scripts from "@/components/Scripts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Video – TRÊN TẦNG MÂY - HOMESTAY & CAMPING & COFFEE",
  description: "Video về Trên Tầng Mây Homestay & Camping & Coffee tại Bảo Lộc, Lâm Đồng.",
};

const VIDEOS = [
  {
    src: "/upload/photo/3369844720174946651-42710.mp4",
    thumb: "/thumbs/450x400x1/upload/photo/anh-chup-man-hinh-2023-12-22-luc-094013-81840.png",
    ten: "DIARY 19/12 - NHẬT KÝ ĐẾN TRÊN TẦNG MÂY",
  },
  {
    src: "/upload/photo/9086854556890904010-97390.mp4",
    thumb: "/thumbs/450x400x1/upload/photo/z4949497170058cc4d13fbd14f357f18d13439d6a12ce0-13480.jpg",
    ten: 'KHÔNG GIAN "TRÊN TẦNG MÂY"',
  },
  {
    src: "/upload/photo/20220913065138-10380.mp4",
    thumb: "/thumbs/450x400x1/upload/photo/20220913070102-39370.jpg",
    ten: "KHÔNG GIAN SĂN MÂY KHIẾN BẠN PHẢI ĐẮM CHÌM Ở NƠI ĐÂY",
  },
  {
    src: "/upload/photo/4949497170254-73780.mp4",
    thumb: "/thumbs/450x400x1/upload/photo/3979989408913230827918713326924949265960650n-2402.jpg",
    ten: "CHÀO ĐÓN TUỔI MỚI VỚI NHỮNG ĐIỀU MỚI MẺ HƠN",
  },
  {
    src: "/upload/photo/4949497171361-93700.mp4",
    thumb: "/thumbs/450x400x1/upload/photo/z4949497171363c2ce551426eb5b73a8d9a5cbb8568ee7-61010.jpg",
    ten: "LỬA TRẠI VÀ CÁC HOẠT ĐỘNG VUI CHƠI",
  },
  {
    src: "/upload/photo/video-moi.mp4",
    thumb: "/upload/photo/video-moi-thumb.jpg",
    ten: "VIDEO MỚI",
  },
];

export default function VideoPage() {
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
              <span>Video</span>
            </li>
          </ol>
        </div>
      </div>
      <div className="wrap-main w-clear">
        <div className="title-main" style={{ marginBottom: "20px" }}>
          <span>Video</span>
        </div>
        <div className="content-main">
          <div className="css_flex_video">
            {VIDEOS.map((v, i) => (
              <a
                key={i}
                className="video text-decoration-none"
                data-fancybox="video"
                data-src={v.src}
                title={v.ten}
              >
                <p className="pic-video scale-img">
                  <img src={v.thumb} alt={v.ten} style={{ width: "100%", height: "220px", objectFit: "cover", display: "block" }} />
                </p>
                <h3 className="name-video text-split">{v.ten}</h3>
              </a>
            ))}
          </div>
        </div>
      </div>
      <Footer /><SocialButtons /><Scripts />
    </div>
  );
}
