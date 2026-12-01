// AddToAny share widget — giống bản ttm gốc
// Script addtoany được load trong Scripts.tsx

export default function ShareButtons() {
  return (
    <div className="share">
      <b>Chia sẻ:</b>
      <div className="social-plugin w-clear" style={{ marginTop: "8px" }}>
        <div
          className="a2a_kit a2a_kit_size_32 a2a_default_style"
          data-a2a-title="Share"
        >
          <a className="a2a_dd" href="https://www.addtoany.com/share"></a>
          <a className="a2a_button_facebook"></a>
          <a className="a2a_button_twitter"></a>
          <a className="a2a_button_facebook_messenger"></a>
        </div>
        <style>{`.a2a_svg{height: 30px !important}`}</style>
      </div>
    </div>
  );
}
