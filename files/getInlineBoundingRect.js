__d(
  "getInlineBoundingRect",
  ["Rect"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = e.getClientRects();
      if (!t || n.length === 0) return r("Rect").getElementBounds(e);
      for (var o, a = !1, i = 0; i < n.length; i++) {
        var l = new (r("Rect"))(
            Math.round(n[i].top),
            Math.round(n[i].right),
            Math.round(n[i].bottom),
            Math.round(n[i].left),
            "viewport",
          ).convertTo("document"),
          s = l.getPositionVector(),
          u = s.add(l.getDimensionVector());
        if (!o || (s.x <= o.l && s.y > o.t)) {
          if (a) break;
          o = new (r("Rect"))(s.y, u.x, u.y, s.x, "document");
        } else
          ((o.t = Math.min(o.t, s.y)), (o.b = Math.max(o.b, u.y)), (o.r = u.x));
        l.contains(new (r("Rect"))(t)) && (a = !0);
      }
      return (o || (o = r("Rect").getElementBounds(e)), o);
    }
    l.default = e;
  },
  98,
);
