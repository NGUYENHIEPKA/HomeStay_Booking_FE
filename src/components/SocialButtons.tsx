export default function SocialButtons() {
  return (
    <>
      <a
        className="btn-zalo btn-frame text-decoration-none"
        target="_blank"
        href="https://zalo.me/0862666551"
        rel="noopener noreferrer"
      >
        <div className="animated infinite zoomIn kenit-alo-circle"></div>
        <div className="animated infinite pulse kenit-alo-circle-fill"></div>
        <i>
          <img src="/assets/images/zl.png" alt="Zalo" />
        </i>
      </a>
      <a
        className="btn-phone btn-frame text-decoration-none"
        href="https://www.tiktok.com/@trentangmay?_t=8hyiqqPI0hN&_r=1"
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className="animated infinite zoomIn kenit-alo-circle"></div>
        <div className="animated infinite pulse kenit-alo-circle-fill"></div>
        <i>
          <img src="/assets/images/tiktok.png" alt="TikTok" />
        </i>
      </a>
      <a
        className="btn-messenger btn-frame text-decoration-none"
        href="https://m.me/TrenTangMay"
        target="_blank"
        rel="noopener noreferrer"
        style={{bottom:"145px"}}
      >
        <div className="animated infinite zoomIn kenit-alo-circle"></div>
        <div className="animated infinite pulse kenit-alo-circle-fill"></div>
        <i>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.908 1.37 5.504 3.526 7.237V22l3.308-1.814A10.63 10.63 0 0 0 12 20.486c5.523 0 10-4.145 10-9.243S17.523 2 12 2zm1.057 12.44l-2.56-2.72-4.99 2.72 5.49-5.83 2.624 2.72 4.924-2.72-5.488 5.83z"/></svg>
        </i>
      </a>
      {/* Nút scroll to top */}
      <a className="scrollToTop" href="#" style={{display:"none"}}>
        <img src="/assets/images/top.png" alt="Lên đầu trang" />
      </a>
    </>
  );
}
