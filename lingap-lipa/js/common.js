(function () {
  var t = document.getElementById("tip");
  function show(el, x, y) {
    t.textContent = el.getAttribute("data-tip");
    t.hidden = false;
    var w = t.offsetWidth,
      h = t.offsetHeight;
    t.style.left = Math.max(8, Math.min(x - w / 2, innerWidth - w - 8)) + "px";
    t.style.top = (y - h - 12 < 8 ? y + 16 : y - h - 12) + "px";
  }
  function hide() {
    t.hidden = true;
  }
  document.addEventListener("pointermove", function (e) {
    var el = e.target.closest && e.target.closest("[data-tip]");
    el ? show(el, e.clientX, e.clientY) : hide();
  });
  document.addEventListener("focusin", function (e) {
    var el = e.target.closest("[data-tip]");
    if (el) {
      var r = el.getBoundingClientRect();
      show(el, r.left + r.width / 2, r.top);
    }
  });
  document.addEventListener("focusout", hide);
  document.addEventListener("scroll", hide, true);
  var menu = document.getElementById("sbm");
  function page() {
    menu.checked = false;
    hide();
    var m = document.querySelector("main");
    m.scrollTop = 0;
    requestAnimationFrame(function () {
      m.scrollTop = 0;
    });
  }
  addEventListener("hashchange", page);
  document.querySelector("nav").addEventListener("click", function (e) {
    if (e.target.closest("a")) menu.checked = false;
  });
  var d = document.getElementById("today");
  if (d)
    d.textContent = new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
})();
