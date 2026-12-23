__d(
  "WAWebHoverBarPointerGeometry",
  [],
  function (t, n, r, o, a, i) {
    var e = 250,
      l = 360,
      s = 650,
      u = 1600,
      c = 90,
      d = 5,
      m = 24,
      p = 4,
      _ = 4,
      f = 2,
      g = 3;
    function h(t, n, r, o) {
      var a = t.bar,
        i = t.bubble,
        d = t.isClosing,
        m = t.isFlipped,
        p = t.isMenuActive,
        _ = t.isPointerRaised;
      if (!m || !_ || d || p || n.buttons !== 0 || a == null || i == null)
        return null;
      var f = y(
        i.getBoundingClientRect(),
        a.getBoundingClientRect(),
        n.clientX,
        n.clientY,
      );
      if (f == null) return null;
      var g = new AbortController(),
        h = { capture: !0, passive: !0, signal: g.signal },
        C = n.timeStamp;
      return (
        r(e),
        document.addEventListener(
          "mousemove",
          function (e) {
            var t = f(e.clientX, e.clientY);
            if (t === "away") (g.abort(), r(c));
            else if (t !== "pause") {
              var n = t === "turn" ? s : u;
              r(Math.min(l, n - (e.timeStamp - C)));
            }
          },
          h,
        ),
        document.addEventListener("pointerdown", o, h),
        document.addEventListener("keydown", o, h),
        window.addEventListener("scroll", o, h),
        window.addEventListener("resize", o, h),
        window.addEventListener("blur", o, { signal: g.signal }),
        g
      );
    }
    function y(e, t, n, r) {
      var o = t.right - e.right > e.left - t.left,
        a = o ? e.right : -e.left,
        i = o ? t.right : -t.left,
        l = o ? n : -n,
        s = r >= e.bottom && n >= e.left && n <= e.right,
        u = s ? r <= e.bottom + m : l >= a - d && r <= e.bottom + d;
      if (!u || i <= a || l > i + p || r <= t.bottom || r < e.top) return null;
      var c = Math.min(r, e.bottom) + m,
        _ = C(l, r, a);
      return function (e, n) {
        var r = o ? e : -e;
        return r > i + p || n < t.top || n > c ? "away" : _(r, n);
      };
    }
    function C(e, t, n) {
      var r = e,
        o = e + _,
        a = t,
        i = t,
        l = !1,
        s = !1;
      return function (u, c) {
        var m = u >= n - d;
        if (s) {
          if (!m || c > i + d) return "away";
          if (c >= i) return "pause";
        } else {
          if (u < r - d) return "away";
          ((r = Math.max(r, u)), (a = Math.max(a, c)));
          var p = m && c < i,
            h = r > e + _ ? a : t;
          if (((s = (m && c < h - g) || (l && p)), (l = p), !s))
            return u <= o && !p
              ? "pause"
              : ((o = Math.max(o, u + f)), (i = Math.min(i, c)), "turn");
        }
        return ((i = c), "progress");
      };
    }
    ((i.POINTER_LEAVE_MS = c), (i.trackHoverBarBridge = h));
  },
  66,
);
