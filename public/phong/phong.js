// Trang phòng: bấm ảnh mở to (lightbox). Máy tính: phím ← → và Esc. Điện thoại: vuốt trái/phải. Không có JS: bấm ảnh mở file ảnh lớn.
(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll('[data-lb]'));
  if (!items.length) return;
  var box = document.createElement('div');
  box.className = 'lb'; box.hidden = true;
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Xem ảnh lớn');
  box.innerHTML = '<img alt=""><button type="button" class="lb-close" aria-label="Đóng">×</button>' +
    '<button type="button" class="lb-prev" aria-label="Ảnh trước">‹</button><button type="button" class="lb-next" aria-label="Ảnh sau">›</button><p class="lb-count" aria-live="polite"></p>';
  document.body.appendChild(box);
  var img = box.querySelector('img'), count = box.querySelector('.lb-count'), cur = 0, back = null;
  function show(i) {
    cur = (i + items.length) % items.length;
    var a = items[cur], t = a.querySelector('img');
    img.src = a.getAttribute('href'); img.alt = t ? t.alt : '';
    count.textContent = (cur + 1) + ' / ' + items.length;
    var n = items[(cur + 1) % items.length]; (new Image()).src = n.getAttribute('href');   // tải trước ảnh sau
  }
  function open(i) { back = document.activeElement; show(i); box.hidden = false; document.documentElement.classList.add('lb-open'); box.querySelector('.lb-close').focus(); }
  function close() { box.hidden = true; document.documentElement.classList.remove('lb-open'); img.removeAttribute('src'); if (back) back.focus(); }
  items.forEach(function (a, i) { a.addEventListener('click', function (e) { e.preventDefault(); open(i); }); });
  box.querySelector('.lb-close').addEventListener('click', close);
  box.querySelector('.lb-prev').addEventListener('click', function () { show(cur - 1); });
  box.querySelector('.lb-next').addEventListener('click', function () { show(cur + 1); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(cur - 1);
    else if (e.key === 'ArrowRight') show(cur + 1);
    else if (e.key === 'Tab') {   // giữ focus trong hộp
      var b = box.querySelectorAll('button'), f = b[0], l = b[b.length - 1];
      if (e.shiftKey && document.activeElement === f) { e.preventDefault(); l.focus(); }
      else if (!e.shiftKey && document.activeElement === l) { e.preventDefault(); f.focus(); }
    }
  });
  var x0 = null, y0 = null;
  box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(cur + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();
