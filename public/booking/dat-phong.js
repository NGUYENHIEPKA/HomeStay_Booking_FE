// Mục Đặt phòng: tra phòng trống qua /api/phong-trong (server tự gọi app booking), gửi yêu cầu qua /api/dat-phong
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var fin = $('dp-in'), fout = $('dp-out'), fg = $('dp-guests'), res = $('dp-result'), form = $('dp-form'), done = $('dp-done');
  if (!fin || !res) return;
  var ZALO = 'Nhắn Zalo <a href="https://zalo.me/0862666551" target="_blank" rel="noopener">0862 666 551</a>';
  var last = null, seq = 0;

  function vnToday(add) {
    var d = new Date(Date.now() + 7 * 3600e3 + (add || 0) * 86400e3);
    return d.toISOString().slice(0, 10);
  }
  function addDays(s, n) { var d = new Date(s + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function nights(a, b) { return Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 864e5); }
  function vn(s) { var p = s.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  for (var i = 1; i <= 30; i++) { var o = document.createElement('option'); o.value = i; o.textContent = i + ' khách'; fg.appendChild(o); }
  var qs = new URLSearchParams(location.search), today = vnToday(0);
  var ci = qs.get('check_in'), co = qs.get('check_out');
  fin.min = today;
  fin.value = ci && ci >= today ? ci : today;
  fout.value = co && co > fin.value ? co : addDays(fin.value, 1);
  fout.min = addDays(fin.value, 1);
  fg.value = Math.min(30, Math.max(1, parseInt(qs.get('guests'), 10) || 2));

  // ?phong=<loại> (từ trang /phong/<loại> hoặc thẻ phòng trang chủ): chọn sẵn 1 chỗ trống đúng loại. Tên chỗ ở theo app booking
  // (Phòng View, Nhà Trên Cây, Nhà Gỗ 1-3, Phòng Đơn, Bungalow 1-2) -> so khớp không dấu, không phân biệt hoa thường.
  var LOAI = {
    'view-3-mat-kinh': { ten: 'Phòng view 3 mặt kính', re: /phong view|view 3 mat kinh/ },
    'nha-go-tren-cay': { ten: 'Nhà gỗ trên cây', re: /tren cay/ },
    'nha-go': { ten: 'Nhà gỗ', re: /^nha go(?!.*tren cay)/ },
    'phong-don': { ten: 'Phòng đơn', re: /phong don/ },
    'bungalow': { ten: 'Bungalow', re: /bungalow/ }
  };
  var loai = LOAI[qs.get('phong')] || null, touched = false;
  function plain(s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().trim(); }
  function isLoai(name) { return !!(loai && loai.re.test(plain(name))); }

  function selected() {
    return Array.prototype.map.call(res.querySelectorAll('input[name="dp-unit"]:checked'), function (x) { return x.value; });
  }
  function updatePicked() {
    var u = selected(), n = last ? nights(last.check_in, last.check_out) : 0;
    $('dp-picked').innerHTML = last
      ? 'Nhận ' + vn(last.check_in) + ' → trả ' + vn(last.check_out) + ' (' + n + ' đêm), ' + esc(fg.value) + ' khách.<br>Chỗ ở: <b>' +
        (u.length ? u.map(esc).join(', ') : 'chưa chọn - Trên Tầng Mây sẽ gợi ý chỗ phù hợp') + '</b>'
      : '';
  }

  function check() {
    var a = fin.value, b = fout.value;
    done.hidden = true;
    if (!a || !b || b <= a) { res.innerHTML = '<p class="dp-msg dp-warn">Ngày trả phòng phải sau ngày nhận phòng.</p>'; form.hidden = true; return; }
    if (a < today) { res.innerHTML = '<p class="dp-msg dp-warn">Ngày nhận phòng đã qua, bạn chọn lại giúp nhé.</p>'; form.hidden = true; return; }
    var my = ++seq;
    res.innerHTML = '<p class="dp-msg">Đang xem phòng trống…</p>';
    fetch('/api/phong-trong?check_in=' + a + '&check_out=' + b, { headers: { accept: 'application/json' } })
      .then(function (r) { return r.json(); })
      .catch(function () { return { ok: false, message: 'Chưa tra được phòng trống lúc này.' }; })
      .then(function (j) { if (my === seq) render(j, a, b); });
  }

  function render(j, a, b) {
    if (!j || !j.ok) {
      last = { check_in: a, check_out: b, units: [] };
      var m = esc((j && j.message) || 'Chưa tra được phòng trống lúc này.');
      if (!(j && j.reason === 'bad_date')) m = /Zalo 0862 666 551/.test(m) ? m.replace('Zalo 0862 666 551', ZALO.replace('Nhắn ', '')) : m + ' ' + ZALO + ' để kiểm tra.';
      res.innerHTML = '<p class="dp-msg dp-warn" id="dp-error">' + m + '</p>';
      form.hidden = !!(j && j.reason === 'bad_date');
      updatePicked();
      return;
    }
    last = j;
    var head = '<p class="dp-sum" id="dp-sum">Đêm ' + vn(j.check_in) + ' → ' + vn(j.check_out) + ' (' + j.nights + ' đêm): còn <b id="dp-count">' +
      j.available_count + '</b>/' + j.total + ' chỗ ở trống</p>';
    if (!j.available_count) {
      res.innerHTML = head + '<p class="dp-msg dp-warn">Ngày này đã kín hết. Bạn thử ngày khác hoặc ' + ZALO + ' để được báo khi có phòng trống.</p>';
      form.hidden = true;
      return;
    }
    var pick = !touched && loai ? (j.units.filter(function (u) { return u.available && isLoai(u.name); })[0] || null) : null;
    var items = j.units.slice().sort(function (x, y) { return (isLoai(y.name) - isLoai(x.name)) || (y.available - x.available); }).map(function (u) {
      return u.available
        ? '<label class="dp-unit dp-free"><input type="checkbox" name="dp-unit" value="' + esc(u.name) + '"' + (pick && u === pick ? ' checked' : '') + '><span class="dp-name">' + esc(u.name) + '</span><span class="dp-tag">Còn trống</span></label>'
        : '<div class="dp-unit dp-full"><span class="dp-name">' + esc(u.name) + '</span><span class="dp-tag">Đã kín</span></div>';
    }).join('');
    var note = '';
    if (loai && !touched) note = pick
      ? '<p class="dp-msg" id="dp-loai">Đã chọn sẵn <b>' + esc(pick.name) + '</b> (' + esc(loai.ten) + ') theo phòng bạn vừa xem. Bạn đổi hoặc chọn thêm chỗ khác được.</p>'
      : '<p class="dp-msg dp-warn" id="dp-loai">' + esc(loai.ten) + ' đã kín ngày này. Bạn chọn chỗ khác bên dưới, đổi ngày hoặc ' + ZALO + '.</p>';
    res.innerHTML = head + note + '<p class="dp-hint">Chạm để chọn chỗ ở bạn muốn (chọn được nhiều chỗ cho nhóm đông):</p><div class="dp-units" id="dp-units">' + items + '</div>';
    form.hidden = false;
    updatePicked();
  }

  res.addEventListener('change', function () { touched = true; updatePicked(); });
  fg.addEventListener('change', updatePicked);
  fin.addEventListener('change', function () {
    if (fin.value) { fout.min = addDays(fin.value, 1); if (!fout.value || fout.value <= fin.value) fout.value = addDays(fin.value, 1); }
    check();
  });
  fout.addEventListener('change', check);
  $('dp-search').addEventListener('submit', function (e) { e.preventDefault(); check(); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('dp-name').value.trim(), phone = $('dp-phone').value.trim(), btn = $('dp-send');
    if (!name) { $('dp-name').focus(); return alert('Vui lòng nhập họ tên.'); }
    if (phone.replace(/\D/g, '').length < 9) { $('dp-phone').focus(); return alert('Vui lòng nhập số điện thoại / Zalo đúng.'); }
    if (!last) return;
    btn.disabled = true; btn.textContent = 'Đang gửi…';
    fetch('/api/dat-phong', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ check_in: last.check_in, check_out: last.check_out, guests: fg.value, units: selected(),
        fullname: name, phone: phone, note: $('dp-note').value, website: form.website.value })
    }).then(function (r) { return r.json(); }).catch(function () { return { ok: false }; }).then(function (j) {
      btn.disabled = false; btn.textContent = 'Gửi yêu cầu đặt phòng';
      if (j && j.ok) {
        form.hidden = true;
        done.hidden = false;
        done.innerHTML = '<h3>Cảm ơn bạn!</h3><p>Trên Tầng Mây đã nhận yêu cầu đặt phòng (đang <b>chờ xác nhận</b>). Anh Khiêm sẽ liên hệ qua Zalo/điện thoại để xác nhận và báo giá chính xác.</p><p>Cần gấp? ' + ZALO + '.</p>';
        done.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        alert((j && j.message) || 'Gửi chưa được, vui lòng nhắn Zalo 0862 666 551 giúp Trên Tầng Mây nhé.');
      }
    });
  });

  check();
})();
