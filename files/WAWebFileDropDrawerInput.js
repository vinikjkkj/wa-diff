__d(
  "WAWebFileDropDrawerInput",
  [],
  function (t, n, r, o, a, i) {
    function e(e, t) {
      for (
        var n,
          r = t.frozenDrawers,
          o = t.getMidDrawers,
          a = t.isOwnedByAnotherChat,
          i = e.target instanceof Element ? e.target : null,
          u = i;
        u != null;
      ) {
        if (u instanceof HTMLElement && (r.has(u) || a(u))) return !0;
        u = u.parentElement;
      }
      var c = l(e);
      if (i == null || c.length === 0) return !1;
      var d = o(),
        m = d.findIndex(function (e) {
          return e.contains(i);
        });
      return m === -1 &&
        ((n = document.getElementById("main")) == null
          ? void 0
          : n.contains(i)) !== !0
        ? !1
        : d.some(function (e, t) {
            if (t <= m || !(r.has(e) || a(e))) return !1;
            var n = s(e);
            return n == null
              ? !1
              : c.every(function (e) {
                  var t = e.clientX,
                    r = e.clientY;
                  return (
                    t >= n.left && t < n.right && r >= n.top && r < n.bottom
                  );
                });
          });
    }
    function l(e) {
      return e instanceof MouseEvent
        ? [e]
        : window.TouchEvent !== void 0 && e instanceof TouchEvent
          ? Array.from(e.changedTouches)
          : [];
    }
    function s(e) {
      for (
        var t = e.getBoundingClientRect(), n = e;
        n.children.length === 1;
      ) {
        n = n.children[0];
        var r = n.getBoundingClientRect();
        if (r.width * r.height === 0) return null;
        if (
          Math.abs(r.top - t.top) > 0.5 ||
          Math.abs(r.left - t.left) > 0.5 ||
          Math.abs(r.width - t.width) > 0.5 ||
          Math.abs(r.height - t.height) > 0.5
        )
          return r;
      }
      return t;
    }
    i.isAimedAtFrozenDrawer = e;
  },
  66,
);
