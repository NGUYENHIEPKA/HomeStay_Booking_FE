// Trang chủ: khung "Đặt phòng" - chọn ngày nhận/trả rồi mở /dat-phong đúng ngày đó (trang đó tự tra phòng trống).
// Không có JS: ô ngày vẫn ẩn, nút vẫn mở /dat-phong như thường.
(function () {
  var box = document.querySelector('.dp-cta-home');
  if (!box) return;
  var fin = box.querySelector('[data-dp-in]'), fout = box.querySelector('[data-dp-out]'), go = box.querySelector('a');
  if (!fin || !fout || !go) return;
  function day(s, n) {   // ngày theo giờ Việt Nam, dạng YYYY-MM-DD
    var d = s ? new Date(s + 'T00:00:00Z') : new Date(Date.now() + 7 * 3600e3);
    d.setUTCDate(d.getUTCDate() + (n || 0));
    return d.toISOString().slice(0, 10);
  }
  var today = day();
  fin.min = today; fin.value = today; fout.value = day(today, 1);
  function sync() {
    if (!fin.value || fin.value < today) fin.value = today;
    fout.min = day(fin.value, 1);
    if (!fout.value || fout.value <= fin.value) fout.value = day(fin.value, 1);
    go.href = 'dat-phong?check_in=' + fin.value + '&check_out=' + fout.value;
  }
  fin.addEventListener('change', sync);
  fout.addEventListener('change', sync);
  sync();
  Array.prototype.forEach.call(box.querySelectorAll('.dp-cta-date'), function (l) { l.hidden = false; });
})();
