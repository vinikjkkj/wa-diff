__d(
  "WAWebConversationWidthScrollAnchor",
  [],
  function (t, n, r, o, a, i) {
    var e = 1,
      l = 80,
      s = new Set(["ArrowUp", "PageUp", "Home"]);
    function u(e, t) {
      var n = c(e),
        r = d(e),
        o = m(e, r),
        a = -1 / 0,
        i;
      function u(t) {
        ((r = t), (o = m(e, t)));
      }
      function p() {
        c(e) === n && u(d(e));
      }
      function _(e) {
        !e.defaultPrevented && !e.ctrlKey && e.deltaY < 0 && (a = Date.now());
      }
      function f(e) {
        var t,
          n =
            e.touches.length === 1
              ? (t = e.touches[0]) == null
                ? void 0
                : t.clientY
              : null;
        (e.type === "touchmove" &&
          i != null &&
          n != null &&
          n > i &&
          (a = Date.now()),
          (i = n));
      }
      function g(e) {
        !e.defaultPrevented &&
          (s.has(e.key) || (e.key === " " && e.shiftKey)) &&
          (a = Date.now());
      }
      var h = new ResizeObserver(function () {
          var i = c(e);
          if (i !== 0) {
            var s = d(e);
            (i !== n && o && Date.now() - a > l && m(e, r) && !m(e, s) && t(),
              (n = i),
              u(s));
          }
        }),
        y = new Set();
      function C() {
        var t = new Set(Array.from(e.children));
        for (var n of y) t.has(n) || h.unobserve(n);
        for (var r of t) y.has(r) || h.observe(r);
        ((y = t), p());
      }
      var b = new MutationObserver(C);
      return (
        b.observe(e, { childList: !0 }),
        h.observe(e),
        C(),
        e.addEventListener("scroll", p, { passive: !0 }),
        e.addEventListener("wheel", _, { passive: !0 }),
        e.addEventListener("touchstart", f, { passive: !0 }),
        e.addEventListener("touchmove", f, { passive: !0 }),
        e.addEventListener("keydown", g),
        function () {
          (e.removeEventListener("scroll", p),
            e.removeEventListener("wheel", _),
            e.removeEventListener("touchstart", f),
            e.removeEventListener("touchmove", f),
            e.removeEventListener("keydown", g),
            b.disconnect(),
            h.disconnect());
        }
      );
    }
    function c(e) {
      return e.getBoundingClientRect().width;
    }
    function d(e) {
      return Math.max(0, e.scrollHeight - e.clientHeight);
    }
    function m(t, n) {
      return t.scrollTop >= n - e;
    }
    i.keepConversationAtBottomOnWidthChange = u;
  },
  66,
);
