(function () {
  "use strict";
  var state = document.getElementById("state");
  var detail = document.getElementById("detail");
  var countdown = document.getElementById("countdown");

  var match = (navigator.userAgent || "").match(/PlayStation 4[ /]([\d.]+)/i);
  var fw = NaN;
  if (match) {
    var fwParts = match[1].split(".");
    var fwMinor = fwParts[1] || "00";
    if (fwMinor.length === 1) fwMinor = "0" + fwMinor;
    fw = parseFloat(fwParts[0] + "." + fwMinor);
  }
  var engine = "";

  if (fw === 5.05 || fw === 5.07) engine = "مسار 5.05 – 5.07";
  else if (fw >= 7 && fw <= 8.52) engine = "مسار 7.00 – 8.52";
  else if (fw === 14.04) engine = "مسار 14.04 (Afunix)";
  else if (fw >= 9 && fw <= 14.02) engine = "مسار 9.00 – 14.02 (Wobkot)";

  state.setAttribute("dir", "rtl");
  detail.setAttribute("dir", "rtl");
  countdown.setAttribute("dir", "rtl");

  if (!engine) {
    state.textContent = match ? "هذا الإصدار غير مدعوم" : "افتح الصفحة من متصفح PS4";
    state.className = "error";
    if (match) {
      detail.textContent = "الإصدار المكتشف: " + match[1] + " — المدعوم: 5.05 / 5.07 و 7.00 – 8.52 و 9.00 – 14.04";
    } else {
      detail.textContent = "لم يتم التعرف على جهاز PS4";
    }
    countdown.textContent = "يمكنك الرجوع إلى الصفحة الرئيسية.";
    return;
  }

  state.textContent = "تم التعرف على الإصدار " + match[1];
  state.className = "ready";
  detail.textContent = "تم اختيار المسار المناسب تلقائيًا: " + engine;

  var seconds = 10;
  function tick() {
    countdown.textContent = "يبدأ التجهيز تلقائيًا خلال " + seconds + " ثوانٍ...";
    if (seconds <= 0) {
      location.replace("../g2all/index.html");
      return;
    }
    seconds -= 1;
    setTimeout(tick, 1000);
  }
  tick();
})();
