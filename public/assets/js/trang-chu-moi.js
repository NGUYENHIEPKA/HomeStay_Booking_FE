// Trang chủ mới: ô tìm phòng -> /dat-phong?check_in=&check_out=&guests= (trang đặt phòng tự tra phòng trống).
// Không có JS: nút vẫn mở /dat-phong như thường.
(function () {
  var box = document.querySelector('.tc-search');
  if (!box) return;
  var fin = box.querySelector('[data-tc-in]'), fout = box.querySelector('[data-tc-out]'), fg = box.querySelector('[data-tc-guests]'), go = box.querySelector('[data-tc-go]');
  if (!fin || !fout || !fg || !go) return;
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
    go.href = 'dat-phong?check_in=' + fin.value + '&check_out=' + fout.value + '&guests=' + fg.value;
  }
  fin.addEventListener('change', sync);
  fout.addEventListener('change', sync);
  fg.addEventListener('change', sync);
  sync();
})();
