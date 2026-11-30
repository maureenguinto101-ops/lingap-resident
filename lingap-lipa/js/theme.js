/* Keeps dark mode and the open chat window the same on every page. */
(function () {
  var boxes = { dk: "ll.dark", cb: "ll.chat" };
  function save() {
    Object.keys(boxes).forEach(function (id) {
      var el = document.getElementById(id);
      try {
        sessionStorage.setItem(boxes[id], el.checked ? "1" : "");
      } catch (e) {}
    });
  }
  Object.keys(boxes).forEach(function (id) {
    try {
      document.getElementById(id).checked = sessionStorage.getItem(boxes[id]) === "1";
    } catch (e) {}
  });
  document.addEventListener("change", save);
  addEventListener("pagehide", save);
})();
