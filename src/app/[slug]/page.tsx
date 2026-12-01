import { notFound } from "next/navigation";
import fs from "fs";
import path from "path";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SocialButtons from "@/components/SocialButtons";
import Scripts from "@/components/Scripts";

import ShareButtons from "@/components/ShareButtons";

export const instant = false;

// Các slug từ nguồn tin mới (source/tin)
const TIN_MOI = [
  "san-may-bao-loc-nha-go-tren-cay",
  "di-bao-loc-2-ngay-1-dem",
  "camping-bao-loc-cuoi-tuan",
  "doi-che-lua-trai-bao-loc",
  "homestay-bao-loc-view-san-may",
];

  // Các slug từ mirror cũ
const TIN_CU = [
  "du-lich-bao-loc-diem-den-lang-man-cho-cap-doi-moi-nhat",
  "homestay-tai-bao-loc-tren-tang-may-noi-khoi-dau-hanh-trinh-nghi-duong",
  "bao-loc-co-gi-choi",
  "noi-checkin-dep-lung-linh",
  "dia-diem-nghi-duong-ly-tuong",
  // Trang dịch vụ / combo
  "combo-phong-nha-go-chu-nhat-den-thu-6",
  "combo-phong-nha-go-dem-thu-7-le",
  "combo-phong-don-chu-nhat-den-thu-6",
  "combo-phong-don-dem-thu-7-le",
  "bungalow-combo-4-5-nguoi-chu-nhat-thu-6",
  "bungalow-combo-4-5-nguoi-dem-thu-7-le",
  "bungalow-combo-6-8-nguoi-chu-nhat-den-thu-6",
  "bungalow-combo-6-8-nguoi-dem-thu-7-le",
  // Trang hoạt động ngoài trời
  "hoat-dong-o-thac",
  "bbq-duoi-thac",
  "team-building",
  // Trang không gian (từ đặt phòng)
  "khong-gian-phong-nha-go",
  "khong-gian-homestay",
  "khong-gian-camping",
];

interface Meta {
  slug: string;
  title: string;
  h1: string;
  description: string;
  datePublished?: string;
  card?: string;
  faqTitle?: string;
  faq?: [string, string][];
  video?: {
    file: string;
    poster?: string;
    posterWebp?: string;
    description?: string;
  };
}

function getTinMoi(slug: string): { meta: Meta; content: string } | null {
  try {
    const metaPath = path.join(process.cwd(), "src", "tin-data", `${slug}.json`);
    const contentPath = path.join(process.cwd(), "src", "tin-data", `${slug}.html`);
    const meta = JSON.parse(fs.readFileSync(metaPath, "utf-8"));
    const content = fs.readFileSync(contentPath, "utf-8");
    return { meta, content };
  } catch { return null; }
}

function getTinCu(slug: string): { title: string; content: string; album: string; datePublished?: string } | null {
  try {
    const htmlPath = path.join(
      process.cwd(), "src", "mirror-data", `${slug}.html`
    );
    const html = fs.readFileSync(htmlPath, "utf-8");
    // Extract title
    const titleMatch = html.match(/<title>(.*?)<\/title>/);
    const title = titleMatch ? titleMatch[1] : slug;
    // Extract datePublished từ JSON-LD
    const dateMatch = html.match(/"datePublished":\s*"(\d{4}-\d{2}-\d{2})"/);
    const datePublished = dateMatch ? dateMatch[1] : undefined;
    // Extract content-main (phần text) - có thể không có
    const contentMatch = html.match(
      /<div[^>]*class="[^"]*content-main[^"]*autoHeight[^"]*"[^>]*id="toc-content"[^>]*>([\s\S]*?)<\/div>\s*\n?\s*<div[^>]*class="[^"]*content-main album/
    );
    const content = contentMatch ? contentMatch[1] : "";
    // Extract album-gallery — 2 pattern: sau content text, hoặc standalone (trang không gian)
    const albumMatch = html.match(
      /<div[^>]*class="[^"]*content-main album-gallery[^"]*"[^>]*>([\s\S]*?)<\/div>\s*\n?\s*(?:<div[^>]*class="[^"]*share|<\/div>\s*\n?\s*<div[^>]*class="[^"]*footer)/
    );
    const album = albumMatch ? albumMatch[1] : "";
    return { title, content, album, datePublished };
  } catch { return null; }
}

// Map tên hiển thị mới cho các trang combo (khác với title trong HTML mirror)
const COMBO_TEN: Record<string, string> = {
  "combo-phong-nha-go-chu-nhat-den-thu-6": "COMBO PHÒNG NHÀ GỖ TỪ CHỦ NHẬT ĐẾN THỨ 6",
  "combo-phong-nha-go-dem-thu-7-le": "COMBO PHÒNG NHÀ GỖ ĐÊM THỨ 7 – LỄ",
  "combo-phong-don-chu-nhat-den-thu-6": "COMBO PHÒNG ĐƠN TỪ CHỦ NHẬT ĐẾN THỨ 6",
  "combo-phong-don-dem-thu-7-le": "COMBO PHÒNG ĐƠN ĐÊM THỨ 7 – LỄ",
  "bungalow-combo-4-5-nguoi-chu-nhat-thu-6": "BUNGALOW COMBO 4-5 NGƯỜI CHỦ NHẬT - THỨ 6",
  "bungalow-combo-4-5-nguoi-dem-thu-7-le": "BUNGALOW COMBO 4-5 NGƯỜI ĐÊM THỨ 7 – LỄ",
  "bungalow-combo-6-8-nguoi-chu-nhat-den-thu-6": "BUNGALOW COMBO 6-8 NGƯỜI TỪ CHỦ NHẬT ĐẾN THỨ 6",
  "bungalow-combo-6-8-nguoi-dem-thu-7-le": "BUNGALOW COMBO 6-8 NGƯỜI ĐÊM THỨ 7 – LỄ",
};

export function generateStaticParams() {
  return [...TIN_MOI, ...TIN_CU].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (TIN_MOI.includes(slug)) {
    const data = getTinMoi(slug);
    if (!data) return {};
    return { title: `${data.meta.title} – Trên Tầng Mây`, description: data.meta.description };
  }
  if (TIN_CU.includes(slug)) {
    const data = getTinCu(slug);
    if (!data) return {};
    return { title: `${data.title} – Trên Tầng Mây` };
  }
  return {};
}

export default async function SlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  // Tin mới
  if (TIN_MOI.includes(slug)) {
    const data = getTinMoi(slug);
    if (!data) notFound();
    const { meta, content } = data!;

    const pageUrl = `https://trentangmay.vn/${slug}`;

    const baiVietKhacMoi = [
      { slug: "san-may-bao-loc-nha-go-tren-cay", title: "Săn mây Bảo Lộc: nhà gỗ trên cây bên cây lá đỏ", date: "13/11/2026" },
      { slug: "di-bao-loc-2-ngay-1-dem", title: "Đi Bảo Lộc 2 ngày 1 đêm", date: "01/01/2025" },
      { slug: "camping-bao-loc-cuoi-tuan", title: "Camping Bảo Lộc cuối tuần", date: "01/01/2025" },
      { slug: "doi-che-lua-trai-bao-loc", title: "Đồi chè lửa trại Bảo Lộc", date: "01/01/2025" },
      { slug: "homestay-bao-loc-view-san-may", title: "Homestay Bảo Lộc view săn mây", date: "01/01/2025" },
    ].filter(b => b.slug !== slug);

    return (
      <div className="wap_main tin-page">
        <div className="header2"><Header /></div>
        <div className="breadCrumbs" style={{ marginBottom: "0" }}>
          <div className="wrap-content">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><a className="text-decoration-none" href="/"><span>Trang chủ</span></a></li>
              <li className="breadcrumb-item"><a className="text-decoration-none" href="/tin-tuc"><span>Tin tức</span></a></li>
              <li className="breadcrumb-item active"><span>{meta.title}</span></li>
            </ol>
          </div>
        </div>
        <div className="wrap-main w-clear">
          <h1 className="title-main" style={{ marginBottom: "20px" }}>
            <span>{meta.h1 || meta.title}</span>
          </h1>
          {meta.datePublished && (
            <div className="time-main">
              <i className="fas fa-calendar-week"></i>
              <span>Ngày đăng: {new Date(meta.datePublished).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" })}</span>
            </div>
          )}
          <div className="content-main autoHeight w-clear">
            {/* Video hoặc ảnh đầu bài */}
            {meta.video ? (
              <figure className="tin-video">
                <video
                  controls
                  poster={`/tin/${slug}/${meta.video.posterWebp || meta.video.poster}`}
                >
                  <source src={`/tin/${slug}/${meta.video.file}`} type="video/mp4" />
                </video>
                {meta.video.description && (
                  <figcaption>{meta.video.description}</figcaption>
                )}
              </figure>
            ) : meta.card ? (
              <figure className="tin-fig">
                <img src={`/tin/${slug}/${meta.card}`} alt={meta.h1 || meta.title} />
              </figure>
            ) : null}

            {/* Nội dung bài */}
            <div className="tin-body" dangerouslySetInnerHTML={{ __html: content }} />

            {/* FAQ */}
            {meta.faq && meta.faq.length > 0 && (
              <div className="tin-body" style={{ marginTop: "2rem" }}>
                <h2>
                  {meta.faqTitle || `Câu hỏi thường gặp khi ${meta.title.toLowerCase()}`}
                </h2>
                <div className="tin-faq">
                  {meta.faq.map(([q, a], i) => (
                    <details key={i}>
                      <summary>{q}</summary>
                      <p>{a}</p>
                    </details>
                  ))}
                </div>
              </div>
            )}

            {/* CTA đặt phòng */}
            <div className="tin-body">
              <div className="tin-cta">
                <p>Chọn ngày để xem phòng còn trống, hoặc gọi hotline <a href="tel:0862666551" style={{ color: "var(--maincolor)", fontWeight: 700 }}>0862 666 551</a> để được tư vấn.</p>
                <a className="tin-btn" href="/dat-phong">Đặt phòng</a>
              </div>
            </div>
          </div>

          <ShareButtons />
          <div className="share othernews mb-3">
            <b>Bài viết khác:</b>
            <ul className="list-news-other">
              {baiVietKhacMoi.map(b => (
                <li key={b.slug}>
                  <a className="text-decoration-none" href={`/${b.slug}`} title={b.title}>
                    {b.title} - {b.date}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Footer /><SocialButtons /><Scripts />
      </div>
    );
  }

  // Tin cũ từ mirror
  if (TIN_CU.includes(slug)) {
    const data = getTinCu(slug);
    if (!data) notFound();
    const { title: rawTitle, content, album, datePublished } = data!;
    const title = COMBO_TEN[slug] || rawTitle;

    const pageUrl = `https://trentangmay.vn/${slug}`;
    const isCombo = slug.startsWith("combo-") || slug.startsWith("bungalow-");
    const isHoatDong = ["hoat-dong-o-thac", "bbq-duoi-thac", "team-building"].includes(slug);
    const isKhongGian = ["khong-gian-phong-nha-go", "khong-gian-homestay", "khong-gian-camping"].includes(slug);

    const COMBO_LIST = [
      { slug: "combo-phong-nha-go-chu-nhat-den-thu-6", title: "COMBO PHÒNG NHÀ GỖ TỪ CHỦ NHẬT ĐẾN THỨ 6", date: "02/12/2024" },
      { slug: "combo-phong-nha-go-dem-thu-7-le", title: "COMBO PHÒNG NHÀ GỖ ĐÊM THỨ 7 – LỄ", date: "02/12/2024" },
      { slug: "combo-phong-don-chu-nhat-den-thu-6", title: "COMBO PHÒNG ĐƠN TỪ CHỦ NHẬT ĐẾN THỨ 6", date: "06/12/2023" },
      { slug: "combo-phong-don-dem-thu-7-le", title: "COMBO PHÒNG ĐƠN ĐÊM THỨ 7 – LỄ", date: "06/12/2023" },
      { slug: "bungalow-combo-4-5-nguoi-chu-nhat-thu-6", title: "BUNGALOW COMBO 4-5 NGƯỜI CHỦ NHẬT - THỨ 6", date: "06/12/2023" },
      { slug: "bungalow-combo-4-5-nguoi-dem-thu-7-le", title: "BUNGALOW COMBO 4-5 NGƯỜI ĐÊM THỨ 7 – LỄ", date: "02/12/2024" },
      { slug: "bungalow-combo-6-8-nguoi-chu-nhat-den-thu-6", title: "BUNGALOW COMBO 6-8 NGƯỜI TỪ CHỦ NHẬT ĐẾN THỨ 6", date: "02/12/2024" },
      { slug: "bungalow-combo-6-8-nguoi-dem-thu-7-le", title: "BUNGALOW COMBO 6-8 NGƯỜI ĐÊM THỨ 7 – LỄ", date: "06/12/2023" },
    ];

    const TIN_LIST = [
      { slug: "du-lich-bao-loc-diem-den-lang-man-cho-cap-doi-moi-nhat", title: "Du lịch Bảo Lộc: Điểm Đến Lãng Mạn Cho Cặp Đôi Mới Nhất", date: "01/01/2025" },
      { slug: "homestay-tai-bao-loc-tren-tang-may-noi-khoi-dau-hanh-trinh-nghi-duong", title: "Homestay tại Bảo Lộc – Trên Tầng Mây Nơi Khởi Đầu Hành Trình Nghỉ Dưỡng", date: "04/03/2025" },
      { slug: "bao-loc-co-gi-choi", title: "BẢO LỘC CÓ GÌ CHƠI ?", date: "25/12/2023" },
      { slug: "noi-checkin-dep-lung-linh", title: "Nơi check-in đẹp lung linh tại Bảo Lộc", date: "10/01/2024" },
      { slug: "dia-diem-nghi-duong-ly-tuong", title: "Địa điểm nghỉ dưỡng lý tưởng tại Bảo Lộc", date: "15/02/2024" },
    ];

    const HOAT_DONG_LIST = [
      { slug: "hoat-dong-o-thac", title: "HOẠT ĐỘNG Ở THÁC", date: "03/12/2024" },
      { slug: "bbq-duoi-thac", title: "BBQ DƯỚI THÁC", date: "06/12/2023" },
      { slug: "team-building", title: "TEAM BUILDING", date: "06/12/2023" },
    ];

    const baiVietKhac = (isCombo ? COMBO_LIST : isHoatDong ? HOAT_DONG_LIST : TIN_LIST).filter(b => b.slug !== slug);

    return (
      <div className="wap_main">
        <div className="header2"><Header /></div>
        <div className="breadCrumbs" style={{ marginBottom: "0" }}>
          <div className="wrap-content">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><a className="text-decoration-none" href="/"><span>Trang chủ</span></a></li>
              {isCombo ? (
                <li className="breadcrumb-item"><a className="text-decoration-none" href="/dich-vu"><span>Dịch vụ</span></a></li>
              ) : isHoatDong ? (
                <li className="breadcrumb-item"><a className="text-decoration-none" href="/hoat-dong-ngoai-troi"><span>Hoạt động ngoài trời</span></a></li>
              ) : isKhongGian ? (
                <li className="breadcrumb-item"><a className="text-decoration-none" href="/thu-vien-anh"><span>Hình ảnh</span></a></li>
              ) : (
                <li className="breadcrumb-item"><a className="text-decoration-none" href="/tin-tuc"><span>Tin tức</span></a></li>
              )}
              <li className="breadcrumb-item active"><span>{title}</span></li>
            </ol>
          </div>
        </div>
        <div className="wrap-main w-clear">
          <div className="title-main" style={{ marginBottom: "20px" }}><span>{title}</span></div>
          {/* Hiển thị ngày đăng thật */}
          {datePublished && (
            <div className="time-main">
              <i className="fas fa-calendar-week"></i>
              <span>Ngày đăng: {new Date(datePublished).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" })}</span>
            </div>
          )}

          {/* Banner đặt phòng - chỉ hiện cho trang combo và không gian */}
          {(isCombo || isKhongGian) && (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", padding: "16px 20px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(206,174,136,0.4)", borderRadius: "12px", marginBottom: "16px", flexWrap: "wrap", textAlign: "center" }}>
              <span style={{ fontSize: "15px", color: "#fff" }}>Xem ngay phòng còn trống theo ngày và gửi yêu cầu đặt phòng</span>
              <a href="/dat-phong" style={{ display: "inline-block", padding: "8px 24px", background: "var(--maincolor)", color: "#1b1b1b", fontWeight: 700, borderRadius: "6px", textDecoration: "none", whiteSpace: "nowrap", fontSize: "15px" }}>Đặt phòng</a>
            </div>
          )}

          {content && (
            <div className="content-main autoHeight w-clear" dangerouslySetInnerHTML={{ __html: content }} />
          )}

          {/* Album gallery */}
          {album && (
            <div className="content-main album-gallery css_flex_album w-clear" dangerouslySetInnerHTML={{ __html: album }} />
          )}

          <ShareButtons />

          {/* Khung Bài viết khác */}
          <div className="share othernews mb-3">
            <b>Bài viết khác:</b>
            <ul className="list-news-other">
              {baiVietKhac.map(b => (
                <li key={b.slug}>
                  <a className="text-decoration-none" href={`/${b.slug}`} title={b.title}>
                    {b.title} - {b.date}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Footer /><SocialButtons /><Scripts />
      </div>
    );
  }

  notFound();
}
