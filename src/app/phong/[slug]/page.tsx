import { notFound } from "next/navigation";
import { formatGia } from "@/data/phong";
import { getRoomTypesFromBE } from "@/lib/be-api";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SocialButtons from "@/components/SocialButtons";
import Scripts from "@/components/Scripts";
import PhongGallery from "@/components/PhongGallery";
import fs from "fs";
import path from "path";

export const instant = false;

export async function generateStaticParams() {
  const rooms = await getRoomTypesFromBE();
  return rooms.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const rooms = await getRoomTypesFromBE();
  const phong = rooms.find((p) => p.slug === slug);
  if (!phong) return {};
  return {
    title: `${phong.ten} – Trên Tầng Mây`,
    description: phong.phu,
  };
}

function getAnhList(slug: string): { f: string; max: number; maxh: number }[] {
  try {
    const jsonPath = path.join(process.cwd(), "src", "phong-data", `${slug}.json`);
    const raw = fs.readFileSync(jsonPath, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export default async function PhongPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const rooms = await getRoomTypesFromBE();
  const phong = rooms.find((p) => p.slug === slug);
  if (!phong) notFound();

  const anhList = getAnhList(slug);
  const otherPhong = rooms.filter((p) => p.slug !== slug);

  return (
    <div className="wap_main">
      <div className="header2">
        <Header />
      </div>
      <div className="breadCrumbs">
        <div className="wrap-content">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><a className="text-decoration-none" href="/"><span>Trang chủ</span></a></li>
            <li className="breadcrumb-item"><a className="text-decoration-none" href="/#phong"><span>Phòng</span></a></li>
            <li className="breadcrumb-item active"><span>{phong!.ten}</span></li>
          </ol>
        </div>
      </div>
      <div className="tc" style={{paddingTop: "8px"}}>
        <div className="ph tc-wrap" style={{paddingTop: "0"}}>

          <h1>{phong!.ten}</h1>
          <p className="ph-sub">{phong!.phu}</p>

          <div className="ph-two">
            {/* Gallery ảnh */}
            <div>
              <PhongGallery slug={slug} anhList={anhList} />

              {/* Video */}
              {phong.video.length > 0 && (
                <div className="ph-videos">
                  <h2>Video</h2>
                  <div className="ph-vgrid">
                    {phong.video.map((v) => (
                      <video
                        key={v}
                        src={`/phong/${slug}/${v}.mp4`}
                        poster={`/phong/${slug}/${v}-poster.webp`}
                        controls
                        playsInline
                        muted
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Thông tin + giá */}
            <div className="ph-info">
              <h2>Tiện ích</h2>
              <ul className="ph-ti">
                {phong.tienIch.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>

              <h2 style={{marginTop:"20px"}}>Giá combo</h2>
              <table className="ph-price">
                <thead>
                  <tr>
                    <th></th>
                    <th>Đêm CN – T6</th>
                    <th>Đêm T7, lễ</th>
                  </tr>
                </thead>
                <tbody>
                  {phong.rows.map((r, i) => (
                    <tr key={i}>
                      <th>{r.nhan}</th>
                      <td>{formatGia(r.thuong)}</td>
                      <td>{formatGia(r.cuoiTuan)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <p className="ph-note">
                Giá mỗi người, một đêm, đã gồm BBQ tối, ăn sáng và thức uống tự chọn có ở home vào buổi sáng. Đêm Chủ nhật tính giá ngày thường, đêm thứ 7 và đêm ngày lễ tính giá cuối tuần.
              </p>
              <p className="ph-luutru">
                <strong>Chỉ lưu trú</strong> (không combo): {phong.luuTru}.
              </p>

              <div className="ph-cta">
                <a className="tc-btn tc-btn-dark" href={`/dat-phong?phong=${slug}`}>
                  Đặt phòng này
                </a>
                <a className="tc-btn tc-btn-zalo" href="https://zalo.me/0862666551" target="_blank" rel="noopener noreferrer">
                  Nhắn Zalo hỏi phòng này
                </a>
              </div>
            </div>
          </div>

          {/* Các phòng khác */}
          <div className="ph-end">
            <h2>Các loại phòng khác</h2>
            <ul className="ph-other">
              {otherPhong.map((p) => (
                <li key={p.slug}>
                  <a href={`/phong/${p.slug}`}>{p.ten}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <Footer />
      <SocialButtons />
      <Scripts />
    </div>
  );
}
