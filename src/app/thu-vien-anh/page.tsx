import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SocialButtons from "@/components/SocialButtons";
import Scripts from "@/components/Scripts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hình ảnh – TRÊN TẦNG MÂY - HOMESTAY & CAMPING & COFFEE",
  description: "Thư viện hình ảnh Trên Tầng Mây – Homestay, Camping, Coffee tại Bảo Lộc, Lâm Đồng.",
};

const ALBUMS = [
  {
    id: "gallery43",
    ten: "Không Gian Phòng Nhà Gỗ",
    thumb: "thumbs/450x500x1/upload/product/img17325166312901732524445852-6337.jpg",
    full: "upload/product/img17325166312901732524445852-6337.jpg",
  },
  {
    id: "gallery42",
    ten: "Không Gian Homestay",
    thumb: "thumbs/450x500x1/upload/product/fbimg1698647498206-9060.jpg",
    full: "upload/product/fbimg1698647498206-9060.jpg",
  },
  {
    id: "gallery41",
    ten: "Không Gian Coffee",
    thumb: "thumbs/450x500x1/upload/product/4010281738966915855883541590213045590811036n-9745.jpg",
    full: "upload/product/4010281738966915855883541590213045590811036n-9745.jpg",
  },
  {
    id: "gallery40",
    ten: "Không Gian Camping",
    thumb: "thumbs/450x500x1/upload/product/img20231030101128-1817.jpg",
    full: "upload/product/img20231030101128-1817.jpg",
  },
];

export default function ThuVienAnhPage() {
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
              <span>Hình ảnh</span>
            </li>
          </ol>
        </div>
      </div>
      <div className="wrap-main w-clear">
        <div className="title-main" style={{ marginBottom: "20px" }}>
          <span>Hình ảnh</span>
        </div>
        <div className="content-main">
          <div className="css_flex_album">
            {ALBUMS.map((album) => (
              <div key={album.id} className="album animate__animated animate__delay animate__zoomIn wow">
                <a
                  className="text-decoration-none"
                  data-fancybox={album.id}
                  href={`/${album.full}`}
                  data-caption={album.ten}
                >
                  <p className="pic-album hover_sang2">
                    <img
                      src={`/${album.thumb}`}
                      alt={album.ten}
                      width={350}
                      height={350}
                    />
                  </p>
                  <div className="info-album">
                    <h3 className="name-album text-split"><span>{album.ten}</span></h3>
                  </div>
                </a>
              </div>
            ))}
          </div>
          <div className="clear"></div>
        </div>
      </div>
      <Footer /><SocialButtons /><Scripts />
    </div>
  );
}
