import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TRÊN TẦNG MÂY - HOMESTAY & CAMPING & COFFEE",
  description: "TRÊN TẦNG MÂY - Sảnh đón mây trong lòng Bảo Lộc, Lâm Đồng",
  keywords: "TRÊN TẦNG MÂY, HOMESTAY, CAMPING, COFFEE, Bảo Lộc, Lâm Đồng",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <head>
        <meta name="format-detection" content="telephone=no" />
        <meta name="robots" content="index,follow" />
        <link rel="shortcut icon" href="/upload/photo/logo-3404.png" type="image/x-icon" />
        {/* CSS */}
        <link href="/assets/css/animate.min.css" rel="stylesheet" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <link href="/assets/bootstrap/bootstrap.css" rel="stylesheet" />
        <link href="/assets/fontawesome611/all.css" rel="stylesheet" />
        <link href="/assets/confirm/confirm.css" rel="stylesheet" />
        <link href="/assets/holdon/HoldOn.css" rel="stylesheet" />
        <link href="/assets/fancybox3/jquery.fancybox.css" rel="stylesheet" />
        <link href="/assets/fancybox3/jquery.fancybox.style.css" rel="stylesheet" />
        <link href="/assets/slick/slick.css" rel="stylesheet" />
        <link href="/assets/slick/slick-theme.css" rel="stylesheet" />
        <link href="/assets/slick/slick-style.css" rel="stylesheet" />
        <link href="/assets/datetimepicker/jquery.datetimepicker.css" rel="stylesheet" />
        <link href="/assets/css/style.css" rel="stylesheet" />
        <link href="/assets/css/style-responsive.css" rel="stylesheet" />
        <link href="/assets/css/trang-chu-moi.css" rel="stylesheet" />
        <link href="/assets/css/phong.css" rel="stylesheet" />
        <link href="/assets/css/tin.css" rel="stylesheet" />
        <style>{`:root { --maincolor: #CEAE88; }
.menu ul li a { padding: 12px 10px !important; }
.menu ul li a:before { left: -2px !important; width: 7px !important; height: 7px !important; }
.menu ul.menu-main { flex-wrap: nowrap; }
.btn-messenger { position: fixed !important; right: 20px !important; bottom: 145px !important; z-index: 997; cursor: pointer; display: block; width: 50px; height: 50px; }
.menu ul.menu-main:hover li a.active:before { opacity: 0; }
.menu ul.menu-main li:hover a:before { opacity: 1 !important; }
.header2 .header { position: relative !important; background: #0a0a0a; padding: 10px 0 !important; }
.header2 .menu { position: sticky; top: 0; background: #0a0a0a !important; }
.ph { padding-top: 16px !important; }
.ph-bc { margin-bottom: 6px !important; }
.ph-info { position: sticky; top: 50px !important; }
.breadCrumbs + .wrap-main { margin-top: 16px !important; }
.tc-tin a:hover { color: var(--maincolor) !important; text-decoration: underline !important; }
.tc-tin .tc-btn:hover { color: #1E3B30 !important; text-decoration: none !important; background: #E4ECE7 !important; }
.tin-page .wrap-main { max-width: 900px; margin-left: auto; margin-right: auto; }
`}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
