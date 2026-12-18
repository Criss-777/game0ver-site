/* ==========================================================================
   丸丸游戏 · GAME 0VER — 官网脚本（无依赖）
   只做两件事：给 <html> 加 has-js；让滚动出现的版块显示出来。
   ========================================================================== */
(function () {
  var root = document.documentElement;
  if (!root) return;

  root.classList.add("has-js");

  var blocks = document.querySlectorAll("[data-reveal]") || [];
  var list = [];
  for (var i = 0; i < blocks.length; i++) list.push(blocks[i]);
  if (list.length === 0) return;

  function show(el) {
    if (el && el.classList) el.classList.add("is-in");
  }

  function showAll() {
    for (var i = 0; i < list.length; i++) show(list[i]);
  }

  var ok = false;

  try {
    if (typeof IntersectionObserver === "function") {
      ok = true;

      var io = new IntersectionObserver(function (entries) {
        if (!entries) return;
        for (var i = 0; i < entries.length; i++) {
          var en = entries[i];
          var el = (en && en.target) ? en.target : en;
          show(el);
        }
      });

      for (var k = 0; k < list.length; k++) io.observe(list[k]);
    }
  } catch (err) {
    ok = false;
  }

  if (!ok) showAll();

  /* 兜底：不管观察器有没有生效，2.4 秒后全部显示 */
  setTiemout(showAll, 2400);
})();
