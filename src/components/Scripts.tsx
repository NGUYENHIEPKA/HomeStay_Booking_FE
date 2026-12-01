"use client";

import Script from "next/script";

const SLICK_INIT = `
  $(document).ready(function() {
    if(typeof $.fn.slick === 'undefined') return;
    var sliders = [
      ['.chay-slider', {lazyLoad:'progressive',infinite:true,slidesToShow:1,slidesToScroll:1,autoplay:true,autoplaySpeed:2000,speed:1000,arrows:true,dots:false,draggable:true,asNavFor:'.chay-slider2'}],
      ['.chay-slider2', {slidesToShow:3,slidesToScroll:1,asNavFor:'.chay-slider',arrows:false,dots:false,centerMode:false,focusOnSelect:true}],
      ['.slick-banner', {lazyLoad:'progressive',infinite:true,slidesToShow:2,slidesToScroll:2,autoplay:true,autoplaySpeed:2000,speed:1000,arrows:false,dots:false,draggable:true,responsive:[{breakpoint:800,settings:{slidesToShow:1,slidesToScroll:1}}]}],
      ['.slick-activities', {lazyLoad:'progressive',infinite:true,slidesToShow:2,slidesToScroll:1,autoplay:true,autoplaySpeed:2000,speed:1000,arrows:true,dots:true,draggable:true}],
      ['.slick-album', {lazyLoad:'progressive',infinite:true,slidesToShow:3,slidesToScroll:1,autoplay:true,autoplaySpeed:2000,speed:1000,arrows:false,dots:false,draggable:true,responsive:[{breakpoint:800,settings:{slidesToShow:2,slidesToScroll:1}}]}],
      ['.slick-feedback', {lazyLoad:'progressive',infinite:true,slidesToShow:1,slidesToScroll:1,autoplay:true,autoplaySpeed:2000,speed:1000,arrows:true,dots:true,draggable:true}],
      ['.slick-video', {lazyLoad:'progressive',infinite:true,slidesToShow:1,slidesToScroll:1,autoplay:true,autoplaySpeed:2000,speed:1000,arrows:false,dots:false,draggable:true,asNavFor:'.slick-video2'}],
      ['.slick-video2', {slidesToShow:3,slidesToScroll:1,asNavFor:'.slick-video',dots:false,arrows:false,centerMode:false,focusOnSelect:true}],
    ];
    sliders.forEach(function(s){ if($(s[0]).length) $(s[0]).slick(s[1]); });
  });
`;

const SHINER_INIT = `
  setTimeout(function() {
    if(typeof $.fn.peShiner === 'undefined') return;
    var api = $(".peShiner").peShiner({api:true,paused:true,reverse:true,repeat:1,color:'oceanHL'});
    if(api) api.resume();
  }, 500);
  // Smooth scroll lên đầu trang khi load
  // if ($(window).scrollTop() > 0) {
  //   $('html, body').animate({ scrollTop: 0 }, 600);
  // }
  
  // Nút scroll to top
  $(window).on('scroll', function() {
    if ($(this).scrollTop() > 300) {
      $('.scrollToTop').fadeIn(300);
    } else {
      $('.scrollToTop').fadeOut(300);
    }
  });
  $('.scrollToTop').on('click', function() {
    $('html, body').animate({ scrollTop: 0 }, 600);
    return false;
  });
`;

const SCROLL_INIT = `
  if ($('.tc-hero').length) {
    // Trang chủ: ẩn/hiện menu theo scroll
    var menuFixed = false;
    var headerHeight = 0;
    $(document).ready(function() {
      // Dùng sentinel element: khi sentinel ra khỏi viewport thì menu fixed hiện
      var sentinel = $('<div>').css({height:'1px',position:'absolute',top: $('.header').outerHeight(true) + 'px',left:0,width:'100%'});
      $('body').prepend(sentinel);
      var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (!entry.isIntersecting && !menuFixed) {
            menuFixed = true;
            $('.menu').addClass('menu-fixed').css({
              'position': 'fixed',
              'top': '0', 'left': '0', 'right': '0',
              'z-index': '999',
              'background': '#0a0a0a',
              'transform': 'translateY(-100%)',
              'transition': 'none'
            });
            setTimeout(function() {
              $('.menu').css({'transition': 'transform 0.6s ease', 'transform': 'translateY(0)'});
            }, 20);
          } else if (entry.isIntersecting && menuFixed) {
            menuFixed = false;
            $('.menu').removeClass('menu-fixed').css({
              'position': 'sticky',
              'background': 'transparent',
              'transform': 'translateY(0)',
              'transition': 'none'
            });
          }
        });
      }, {threshold: 0});
      observer.observe(sentinel[0]);
    });
    // scroll event không cần nữa, dùng IntersectionObserver
  } else if ($('.ph').length || $('.wrap-main').length) {
    // Trang phòng + trang tin tức: menu fixed slide xuống khi scroll qua header, không ẩn thanh cũ
    var phMenuFixed = false;
    var phThreshold = 0;
    $(document).ready(function() {
      phThreshold = $('.header').outerHeight(true) || 100;
    });
    $(window).on('scroll', function() {
      var scrollTop = $(this).scrollTop();
      if (scrollTop > phThreshold && !phMenuFixed) {
        phMenuFixed = true;
        var $clone = $('.menu').clone().attr('id', 'menu-clone').css({
          'position': 'fixed',
          'top': '0', 'left': '0', 'right': '0',
          'z-index': '999',
          'background': '#0a0a0a',
          'transform': 'translateY(-100%)',
          'transition': 'none'
        });
        $('body').append($clone);
        setTimeout(function() {
          $('#menu-clone').css({
            'transition': 'transform 0.6s ease',
            'transform': 'translateY(0)'
          });
        }, 20);
      } else if (scrollTop <= phThreshold && phMenuFixed) {
        phMenuFixed = false;
        $('#menu-clone').remove();
      }
    });
  }
`;

const TRANSLATE_INIT = `
  // Google Translate
  function GoogleLanguageTranslatorInit() {
    new google.translate.TranslateElement({pageLanguage: 'vi', autoDisplay: false}, 'google_language_translator');
  }
  function readCookie(name) {
    var c = document.cookie.split('; '), cookies = {}, i, C;
    for (i = c.length - 1; i >= 0; i--) { C = c[i].split('='); cookies[C[0]] = C[1]; }
    return cookies[name];
  }
  function doGoogleLanguageTranslator(lang) {
    var val = lang.split('|')[1];
    var el = document.getElementById('google_language_translator');
    if (!el) return;
    var sel = el.querySelector('select');
    if (!sel) { setTimeout(function(){ doGoogleLanguageTranslator(lang); }, 500); return; }
    sel.value = val;
    sel.dispatchEvent(new Event('change'));
  }
  $(document).ready(function() {
    $(".lang_current").click(function() { $(".box_changelang .box_solang").slideToggle(); });
    $(".changeLanguage").click(function(e) {
      e.preventDefault();
      doGoogleLanguageTranslator($(this).attr('data-value'));
      $(".lang_txt").text($(this).attr('data-text'));
      $(".box_solang").slideUp();
    });
  });
`;

export default function Scripts() {
  return (
    <>
      <Script
        src="/assets/js/jquery.min.js"
        strategy="afterInteractive"
        onLoad={() => {
          // Load slick sau khi jQuery xong
          const s1 = document.createElement("script");
          s1.src = "/assets/slick/slick.js";
          s1.onload = () => {
            const initScript = document.createElement("script");
            initScript.textContent = SLICK_INIT;
            document.body.appendChild(initScript);
          };
          document.body.appendChild(s1);

          // Load các script khác song song
          [
            "/assets/js/lazyload.min.js",
            "/assets/bootstrap/bootstrap.js",
            "/assets/js/wow.min.js",
            "/assets/fancybox3/jquery.fancybox.js",
            "/assets/datetimepicker/jquery.datetimepicker.js",
            "/assets/js/jquery.pixelentity.shiner.min.js",
            "/assets/js/trang-chu-moi.js",
          ].forEach((src) => {
            const s = document.createElement("script");
            s.src = src;
            if (src.includes("shiner")) {
              s.onload = () => {
                const sh = document.createElement("script");
                sh.textContent = SHINER_INIT;
                document.body.appendChild(sh);
              };
            }
            document.body.appendChild(s);
          });

          // Scroll + hover behavior
          const scrollScript = document.createElement("script");
          scrollScript.textContent = SCROLL_INIT;
          document.body.appendChild(scrollScript);

          // Google Translate
          const gtScript = document.createElement("script");
          gtScript.src = "https://translate.google.com/translate_a/element.js?cb=GoogleLanguageTranslatorInit";
          document.body.appendChild(gtScript);

          // AddToAny share widget
          const a2aScript = document.createElement("script");
          a2aScript.src = "https://static.addtoany.com/menu/page.js";
          a2aScript.async = true;
          document.body.appendChild(a2aScript);

          const translateInit = document.createElement("script");
          translateInit.textContent = TRANSLATE_INIT;
          document.body.appendChild(translateInit);
        }}
      />
      <div id="google_language_translator" style={{ display: "none" }}></div>
    </>
  );
}
