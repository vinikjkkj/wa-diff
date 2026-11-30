__d(
  "ContextualLayerDimensions",
  ["LayerBounds", "Locale", "Rect"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return o("LayerBounds").getViewportRectForContext(e.getContext());
    }
    function s(e) {
      var t = e.getBoundingClientRect(),
        n = t.height,
        r = t.width;
      return { x: Math.max(e.offsetWidth, r), y: Math.max(e.offsetHeight, n) };
    }
    function u(e, t) {
      var n = e.getContextBounds("viewport"),
        a = e.simulateOrientation(t, function () {
          return s(e.getContentRoot());
        }),
        i = n.t + t.getOffsetY();
      t.getPosition() === "above"
        ? (i -= a.y)
        : t.getPosition() === "below" && (i += n.b - n.t);
      var l = n.l + t.getOffsetX(),
        u = n.r - n.l;
      if (t.isVertical()) {
        var c = t.getAlignment();
        c === "center"
          ? (l += (u - a.x) / 2)
          : (c === "right") !== o("Locale").isRTL()
            ? (l += u - a.x + t.getArrowOffset())
            : (l -= t.getArrowOffset());
      } else
        (t.getPosition() === "right") !== o("Locale").isRTL()
          ? (l += u)
          : (l -= a.x);
      return new (r("Rect"))(i, l + a.x, i + a.y, l, "viewport");
    }
    ((l.getViewportRect = e), (l.getLayerRect = u));
  },
  98,
);
