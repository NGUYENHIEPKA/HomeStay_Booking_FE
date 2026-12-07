import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SocialButtons from "@/components/SocialButtons";
import Scripts from "@/components/Scripts";
import { formatGia } from "@/data/phong";
import { getRoomTypesFromBE } from "@/lib/be-api";

export const instant = false;

export default async function Home() {
  const rooms = await getRoomTypesFromBE();
  return (
    <div className="wap_main">
      <Header />

      <div className="tc">

        {/* ===== HERO ===== */}
        <section className="tc-hero">
          <picture>
            <source media="(min-width:900px)" srcSet="/trang-chu-img/hero-1600.webp" />
            <img src="/trang-chu-img/hero-900.webp" alt="Khách ngồi bên vách kính ngắm biển mây buổi sáng ở Trên Tầng Mây" />
          </picture>
          <div className="tc-hero-txt tc-wrap">
            <h1>Săn mây Bảo Lộc,&nbsp;ngủ nhà gỗ trên đồi</h1>
            <p>Mỗi combo đã gồm phòng, set BBQ tối, bữa sáng và thức uống buổi sáng khi ngắm mây. Từ 700.000đ một người.</p>
            <div className="tc-hero-cta">
              <a className="tc-btn tc-btn-light" href="/dat-phong">Xem phòng trống</a>
              <a className="tc-btn tc-btn-ghost" href="https://zalo.me/0862666551" target="_blank" rel="noopener noreferrer">Nhắn Zalo hỏi phòng</a>
            </div>
          </div>
        </section>

        {/* ===== Ô TÌM PHÒNG ===== */}
        <div className="tc-search">
          <div className="tc-bar tc-wrap">
            <label>
              Ngày nhận phòng
              <input type="date" name="check_in" data-tc-in />
            </label>
            <label>
              Ngày trả phòng
              <input type="date" name="check_out" data-tc-out />
            </label>
            <label>
              Số người
              <select name="guests" data-tc-guests defaultValue="1">
                <option value="1">1 người</option>
                <option value="2">2 người</option>
                <option value="3">3 người</option>
                <option value="4">4 người</option>
                <option value="5">5 người</option>
                <option value="6">6 người</option>
                <option value="7">7 người</option>
                <option value="8">8 người</option>
              </select>
            </label>
            <a className="tc-btn tc-btn-dark" href="/dat-phong" data-tc-go>Xem phòng trống</a>
          </div>
        </div>

        {/* ===== 5 LOẠI PHÒNG ===== */}
        <section className="tc-sec" id="phong">
          <div className="tc-wrap">
            <h2>Năm loại phòng, giá tính theo người</h2>
            <p className="tc-lead">Giá đã gồm cả combo ăn uống. Đêm thứ 7 và đêm ngày lễ tính giá cuối tuần; đêm Chủ nhật tính giá ngày thường.</p>
            <div className="tc-rooms">
              {rooms.length === 0 ? (
                <p className="tc-lead">
                  Hiện chưa tải được danh sách phòng từ hệ thống. Vui lòng thử lại sau hoặc nhắn Zalo{' '}
                  <a href="https://zalo.me/0862666551" target="_blank" rel="noopener noreferrer">0862 666 551</a>.
                </p>
              ) : (
                rooms.map((r) => (
                  <div className="tc-room" key={r.slug}>
                    <a className="tc-room-pic" href={`/phong/${r.slug}`}>
                      <img src={r.img} alt={r.alt || r.ten} />
                    </a>
                    <div className="tc-room-body">
                      <h3><a className="tc-room-name" href={`/phong/${r.slug}`}>{r.ten}</a></h3>
                      <p className="tc-room-sub">{r.phu}</p>
                      <table>
                        <thead>
                          <tr><th></th><th>Đêm CN – T6</th><th>Đêm T7, lễ</th></tr>
                        </thead>
                        <tbody>
                          {r.rows.map((row, idx) => (
                            <tr key={idx}>
                              <th>{row.nhan}</th>
                              <td>{formatGia(row.thuong)}</td>
                              <td>{formatGia(row.cuoiTuan)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <p className="tc-room-unit">Giá mỗi người, một đêm, đã gồm combo. Chỉ lưu trú (không combo): {r.luuTru}.</p>
                      <a className="tc-room-more" href={`/phong/${r.slug}`}>Xem toàn bộ ảnh phòng →</a>
                      <a className="tc-btn tc-btn-dark" href={`/dat-phong?phong=${r.slug}`}>Đặt phòng này</a>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        {/* ===== COMBO ===== */}
        <section className="tc-sec" style={{background:"#F2F4F2"}} id="combo">
          <div className="tc-wrap">
            <div className="tc-two tc-center">
              <div>
                <h2>Một combo, không phải lo ăn ở đâu</h2>
                <p className="tc-lead">Homestay nằm trên đồi ở Lộc Thành, cách trung tâm Bảo Lộc một đoạn. Vì vậy bữa tối và bữa sáng đã có sẵn ở đây.</p>
                <div className="tc-combo">
                  <div>
                    <h3>Phòng nghỉ</h3>
                    <p>Phòng view kính, nhà gỗ, phòng đơn hoặc bungalow, có chăn ấm cho đêm lạnh.</p>
                  </div>
                  <div>
                    <h3>Set BBQ buổi tối</h3>
                    <p>Nướng ngoài trời, quây quần bên bếp lửa.</p>
                  </div>
                  <div>
                    <h3>Bữa sáng</h3>
                    <p>Ăn sáng tại homestay trước khi lên đường.</p>
                  </div>
                  <div>
                    <h3>Thức uống buổi sáng</h3>
                    <p>Chọn thức uống có ở home, ngồi nhìn biển mây dưới chân đồi lúc bình minh.</p>
                  </div>
                </div>
              </div>
              <img
                className="tc-combo-img"
                src="/trang-chu-img/combo-card.webp"
                alt="Nhà gỗ trên cây cạnh cây lá đỏ"
              />
            </div>
          </div>
        </section>

        {/* ===== ĐÁNH GIÁ ===== */}
        <section className="tc-sec tc-dark" id="danh-gia">
          <div className="tc-wrap">
            <h2 style={{color:"#fff"}}>Khách đã ở nói gì</h2>
            <p className="tc-lead">Đánh giá thật của khách đã ở Trên Tầng Mây nằm trên Google Maps.</p>
            <a className="tc-btn tc-btn-light" href="https://maps.app.goo.gl/RNnwKAVtoe8tYPiW7" target="_blank" rel="noopener noreferrer">Đọc đánh giá trên Google Maps</a>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section className="tc-sec" id="hoi">
          <div className="tc-wrap">
            <div className="tc-two">
              <div>
                <h2>Khách hay hỏi</h2>
                <p className="tc-lead">Câu nào chưa có ở đây, anh chị cứ nhắn Zalo.</p>
                <a className="tc-btn tc-btn-zalo" href="https://zalo.me/0862666551" target="_blank" rel="noopener noreferrer" style={{marginTop:"24px"}}>Nhắn Zalo</a>
              </div>
              <div className="tc-faq">
                <details open>
                  <summary>Giá tính theo phòng hay theo người?</summary>
                  <p>Theo người, một đêm, đã gồm phòng, set BBQ tối, bữa sáng và thức uống tự chọn buổi sáng. Ví dụ 4 người ở Bungalow đêm Chủ nhật tới thứ 6: 4 × 800.000đ = 3.200.000đ. Chỉ thuê phòng không ăn thì tính theo căn (xem từng thẻ phòng). Ở từ 3 đêm giảm 10% trên tổng hóa đơn.</p>
                </details>
                <details>
                  <summary>Ngày lễ và Chủ nhật tính giá nào?</summary>
                  <p>Đêm thứ 7 và đêm các ngày lễ tính giá cuối tuần. Đêm Chủ nhật (tức check-out thứ 2) tính giá ngày thường.</p>
                </details>
                <details>
                  <summary>Mấy giờ nhận và trả phòng?</summary>
                  <p>Nhận phòng từ 14:00. Trả phòng trước 12:00 hôm sau. Check-in sớm hoặc trả muộn liên hệ trước để sắp xếp.</p>
                </details>
                <details>
                  <summary>Đặt cọc thế nào?</summary>
                  <p>Sau khi xác nhận phòng, cọc 30% qua chuyển khoản để giữ chỗ. Hủy trước 3 ngày hoàn cọc 100%.</p>
                </details>
                <details>
                  <summary>Trẻ em tính giá ra sao?</summary>
                  <p>Trẻ dưới 1m2 miễn phí, ngủ chung giường ba mẹ. Trẻ trên 1m2 tính giá người lớn.</p>
                </details>
                <details>
                  <summary>Có mang thú cưng được không?</summary>
                  <p>Hiện tại chưa hỗ trợ thú cưng để đảm bảo trải nghiệm cho các khách khác.</p>
                </details>
                <details>
                  <summary>Mấy giờ thì thấy mây?</summary>
                  <p>Mây thường xuất hiện sớm nhất từ 5:30 – 7:00 sáng. Mùa mây đẹp nhất từ tháng 11 đến tháng 3 năm sau.</p>
                </details>
              </div>
            </div>
          </div>
        </section>

        {/* ===== TIN NỔI BẬT ===== */}
        <section className="tc-sec tc-tin" id="tin">
          <div className="tc-wrap">
            <h2>Tin nổi bật</h2>
            <div className="tc-two tc-center" style={{marginTop:"28px",gap:"40px"}}>
              {/* Ảnh có badge clip */}
              <a href="/san-may-bao-loc-nha-go-tren-cay" style={{display:"block",borderRadius:"14px",overflow:"hidden",flexShrink:0,position:"relative"}}>
                <img
                  src="/tin/san-may-bao-loc-nha-go-tren-cay/card.webp"
                  alt="Săn mây Bảo Lộc ở Trên Tầng Mây"
                  style={{width:"100%",height:"auto",display:"block"}}
                />
                <div style={{position:"absolute",bottom:"12px",left:"12px",background:"rgba(0,0,0,0.6)",color:"#fff",borderRadius:"999px",padding:"6px 14px",display:"flex",alignItems:"center",gap:"8px",fontSize:"14px",fontWeight:600}}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>
                  Clip 22 giây
                </div>
              </a>
              {/* Nội dung */}
              <div style={{display:"flex",flexDirection:"column",gap:"16px"}}>
                <div>
                  <h3 style={{fontSize:"26px",fontWeight:700,marginBottom:"8px"}}>Săn mây Bảo Lộc ở Trên Tầng Mây: nhà gỗ trên cây bên cây lá đỏ</h3>
                  <p style={{color:"#4A5850"}}>Clip flycam biển mây và căn nhà gỗ trên cây cạnh cây lá đỏ ở Lộc Thành.</p>
                  <a href="/san-may-bao-loc-nha-go-tren-cay" style={{color:"#1E3B30",fontWeight:600,marginTop:"8px",display:"inline-block"}}>Đọc bài và xem clip</a>
                </div>
              </div>
            </div>
            {/* Hàng dưới: các tin khác + nút tất cả */}
            <div style={{marginTop:"24px",borderTop:"1px solid #DCE2DE",paddingTop:"16px",display:"flex",alignItems:"center",gap:"24px",flexWrap:"wrap"}}>
              <a href="/du-lich-bao-loc-diem-den-lang-man-cho-cap-doi-moi-nhat" style={{textDecoration:"none",color:"#17241D",fontWeight:600,flex:1,minWidth:"200px"}}>Du lịch Bảo Lộc: Điểm Đến Lãng Mạn Cho Cặp Đôi Mới Nhất</a>
              <a href="/homestay-tai-bao-loc-tren-tang-may-noi-khoi-dau-hanh-trinh-nghi-duong" style={{textDecoration:"none",color:"#17241D",fontWeight:600,flex:1,minWidth:"200px"}}>Homestay tại Bảo Lộc – Trên Tầng Mây Nơi Khởi Đầu Hành Trình Nghỉ Dưỡng</a>
              <a href="/tin-tuc" className="tc-btn tc-btn-line" style={{whiteSpace:"nowrap"}}>Tất cả tin tức</a>
            </div>
          </div>
        </section>

        {/* ===== ĐƯỜNG ĐI ===== */}
        <section className="tc-sec" id="duong-di">
          <div className="tc-wrap">
            <div className="tc-two tc-center">
              <iframe
                className="tc-map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3909.890576490738!2d107.81368697584466!3d11.487817845667951!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31740995f94c7565%3A0xb936990f91106289!2zVHLDqm4gVOG6p25nIE3DonkgSG9tZXN0YXkgLSBDYW1waW5nICYgQ29mZmVl!5e0!3m2!1svi!2s!4v1796027342646!5m2!1svi!2s"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Bản đồ Trên Tầng Mây"
              />
              <div>
                <h2>Đường đi</h2>
                <p className="tc-addr">Thôn 16, xã Lộc Thành, Bảo Lâm, Lâm Đồng</p>
                <div style={{marginTop:"16px"}}>
                  <p><strong>Ô tô, xe máy:</strong> từ quốc lộ 55 vào khoảng 2 km đường đá, từ chân núi lên home là đường bê tông; ô tô lên tận nơi và có chỗ đỗ.</p>
                  <p style={{marginTop:"8px"}}><strong>Xe khách:</strong> đi Phương Trang hoặc Thành Bưởi lên bến xe Bảo Lộc rồi thuê xe máy hoặc đi taxi tới home; hoặc nhờ xe trung chuyển Phương Trang chở tới ngã ba trường Lộc Thành B, tới nơi gọi home ra đón.</p>
                </div>
                <div style={{display:"flex",gap:"12px",marginTop:"20px",flexWrap:"wrap"}}>
                  <a className="tc-btn tc-btn-dark" href="https://maps.app.goo.gl/RNnwKAVtoe8tYPiW7" target="_blank" rel="noopener noreferrer">Mở chỉ đường</a>
                  <a className="tc-btn tc-btn-line" href="tel:0862666551">Gọi 0862 666 551</a>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>

      <Footer />
      <SocialButtons />

      {/* Thanh liên hệ dính đáy mobile */}
      <div className="tc-sticky">
        <a className="tc-s-zalo" href="https://zalo.me/0862666551" target="_blank" rel="noopener noreferrer">Zalo</a>
        <a className="tc-s-tel" href="tel:0862666551">Gọi ngay</a>
        <a className="tc-s-go" href="/dat-phong">Xem phòng trống</a>
      </div>

      <Scripts />
    </div>
  );
}
