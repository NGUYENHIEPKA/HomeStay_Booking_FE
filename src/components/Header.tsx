"use client";

export default function Header() {
  return (
    <>
      {/* Header desktop */}
      <div className="header">
        <div className="header-bottom">
          <div className="wrap-content">
            <a className="logo-header peShiner" href="/">
              <img
                src="/thumbs/120x164x2/upload/photo/logo-9343.png"
                alt="TRÊN TẦNG MÂY - HOMESTAY & CAMPING & COFFEE"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "/thumbs/120x164x2/assets/images/noimage.png";
                }}
              />
            </a>
          </div>
        </div>
        <div className="menu">
          <div className="wrap-content">
            <ul className="menu-main">
              <li>
                <a className="active transition" href="/" title="Trang chủ">
                  Trang chủ
                </a>
              </li>
              <li>
                <a className="transition" href="/gioi-thieu" title="Giới thiệu">
                  Giới thiệu
                </a>
              </li>
              <li>
                <a className="transition" href="/thu-vien-anh" title="Hình ảnh">
                  Hình ảnh
                </a>
              </li>
              <li>
                <a className="transition" href="/dich-vu" title="Dịch vụ">
                  Dịch vụ
                </a>
                <ul>
                  <li>
                    <span></span>
                    <a href="/combo-phong-nha-go-chu-nhat-den-thu-6">
                      COMBO PHÒNG NHÀ GỖ TỪ CHỦ NHẬT ĐẾN THỨ 6
                    </a>
                  </li>
                  <li>
                    <span></span>
                    <a href="/combo-phong-nha-go-dem-thu-7-le">
                      COMBO PHÒNG NHÀ GỖ ĐÊM THỨ 7 – LỄ
                    </a>
                  </li>
                  <li>
                    <span></span>
                    <a href="/combo-phong-don-chu-nhat-den-thu-6">
                      COMBO PHÒNG ĐƠN TỪ CHỦ NHẬT ĐẾN THỨ 6
                    </a>
                  </li>
                  <li>
                    <span></span>
                    <a href="/combo-phong-don-dem-thu-7-le">
                      COMBO PHÒNG ĐƠN ĐÊM THỨ 7 – LỄ
                    </a>
                  </li>
                  <li>
                    <span></span>
                    <a href="/bungalow-combo-4-5-nguoi-chu-nhat-thu-6">
                      BUNGALOW COMBO 4-5 NGƯỜI CHỦ NHẬT - THỨ 6
                    </a>
                  </li>
                  <li>
                    <span></span>
                    <a href="/bungalow-combo-4-5-nguoi-dem-thu-7-le">
                      BUNGALOW COMBO 4-5 NGƯỜI ĐÊM THỨ 7 – LỄ
                    </a>
                  </li>
                  <li>
                    <span></span>
                    <a href="/bungalow-combo-6-8-nguoi-chu-nhat-den-thu-6">
                      BUNGALOW COMBO 6-8 NGƯỜI TỪ CHỦ NHẬT ĐẾN THỨ 6
                    </a>
                  </li>
                  <li>
                    <span></span>
                    <a href="/bungalow-combo-6-8-nguoi-dem-thu-7-le">
                      BUNGALOW COMBO 6-8 NGƯỜI ĐÊM THỨ 7 – LỄ
                    </a>
                  </li>
                </ul>
              </li>
              <li>
                <a className="transition" href="/menu-am-thuc" title="Menu ẩm thực">
                  Menu ẩm thực
                </a>
              </li>
              <li>
                <a className="transition" href="/hoat-dong-ngoai-troi" title="Hoạt động ngoài trời">
                  Hoạt động ngoài trời
                </a>
              </li>
              <li>
                <a className="transition" href="#">
                  Tin tức
                </a>
                <ul>
                  <li>
                    <a href="/tin-tuc" title="Tin tức">
                      Tin tức
                    </a>
                  </li>
                  <li>
                    <a href="/video" title="Video">
                      Video
                    </a>
                  </li>
                </ul>
              </li>
              <li>
                <a className="transition" href="/dat-phong" title="Đặt phòng" style={{color:"var(--maincolor)",fontWeight:700}}>
                  Đặt phòng
                </a>
              </li>
              <li>
                <a className="transition" href="/lien-he" title="Liên hệ">
                  Liên hệ
                </a>
              </li>
              <li>
                <div className="box_changelang ggdich_intro">
                  <div className="lang_current">
                    <div className="lang_txt">Việt Nam</div>
                    <div className="box_so">
                      <i className="fas fa-sort-down"></i>
                    </div>
                  </div>
                  <div className="box_solang">
                    <a data-value="vi|vi" className="changeLanguage" data-text="Việt Nam" href="#" onClick={(e) => e.preventDefault()}>Việt Nam</a>
                    <a data-value="vi|en" className="changeLanguage" data-text="English" href="#" onClick={(e) => e.preventDefault()}>English</a>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className="menu_mobi_add">
        <a className="logo-mb" href="/">
          <img
            src="/thumbs/120x100x2/upload/photo/logo-9343.png"
            alt="Logo"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "/thumbs/120x100x2/assets/images/noimage.png";
            }}
          />
        </a>
        <div className="load-menu">
          <ul></ul>
        </div>
        <div className="thongtin-mb">
          <ul>
            <li className="w-clear">
              <i className="fas fa-map-marker-alt"></i>
              <span></span>Thôn 16, Xã Lộc Thành, Bảo Lâm, Lâm Đồng
            </li>
            <li className="w-clear">
              <i className="fas fa-phone-volume"></i>
              <span></span>0862666551
            </li>
            <li className="w-clear">
              <i className="fas fa-envelope"></i>
              <span></span>booking@trentangmay.vn
            </li>
          </ul>
        </div>
      </div>

      <div className="menu_mobi w-clear">
        <p className="menu_baophu"></p>
        <p className="icon_menu_mobi">
          <i className="fas fa-bars"></i>
        </p>
        <a className="logo-mobi" href="/">
          <img
            src="/thumbs/120x100x2/upload/photo/logo-9343.png"
            alt="Logo"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "/thumbs/120x100x2/assets/images/noimage.png";
            }}
          />
        </a>
        <div className="box_changelang box_changelang2 ggdich_intro">
          <div className="lang_current">
            <div className="lang_txt">Việt Nam</div>
            <div className="box_so">
              <i className="fas fa-sort-down"></i>
            </div>
          </div>
          <div className="box_solang">
            <a data-value="vi|vi" className="changeLanguage" data-text="Việt Nam" href="#" onClick={(e) => e.preventDefault()}>Việt Nam</a>
            <a data-value="vi|en" className="changeLanguage" data-text="English" href="#" onClick={(e) => e.preventDefault()}>English</a>
          </div>
        </div>
      </div>
    </>
  );
}
