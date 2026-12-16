__d(
  "WAWebMediaEditorUtilsKonva",
  [
    "WAWebMediaEditorGeometryPoint",
    "WAWebMediaEditorGeometryRect",
    "WAWebMediaEditorLayersShape",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 8,
      s = 50,
      u = 20,
      c = 1e-6,
      d = Math.PI / 180;
    function m(e) {
      var t = 0,
        n = 0;
      return (
        window.TouchEvent != null && e instanceof window.TouchEvent
          ? e.touches.length > 0
            ? ((t = e.touches[0].clientX), (n = e.touches[0].clientY))
            : ((t = 0), (n = 0))
          : e instanceof MouseEvent && ((t = e.clientX), (n = e.clientY)),
        { clientX: t, clientY: n }
      );
    }
    function p(e, t) {
      var n = m(e),
        r = n.clientX,
        o = n.clientY,
        a = r - t.left,
        i = o - t.top;
      return { pointX: a, pointY: i };
    }
    function _(e, t, n) {
      if ((n === void 0 && (n = !1), !t))
        return new (r("WAWebMediaEditorGeometryPoint"))({ x: 0, y: 0 });
      var o = t.getAbsoluteScale(),
        a = o.x,
        i = o.y,
        l = t.content.getBoundingClientRect(),
        s = p(e, l),
        u = s.pointX,
        c = s.pointY;
      return (
        n &&
          ((u = Math.min(Math.max(0, u), l.width)),
          (c = Math.min(Math.max(0, c), l.height))),
        new (r("WAWebMediaEditorGeometryPoint"))({ x: u / a, y: c / i })
      );
    }
    function f(e) {
      return new (r("WAWebMediaEditorGeometryPoint"))({
        x: e.target.x() - e.target.offsetX(),
        y: e.target.y() - e.target.offsetY(),
      });
    }
    function g(e) {
      return e.target.rotation();
    }
    function h(e) {
      return { x: e.target.scaleX(), y: e.target.scaleY() };
    }
    function y(e) {
      var t, n;
      return (t =
        (n = e.target.attrs.name) == null ? void 0 : n.includes("anchor")) !=
        null
        ? t
        : !1;
    }
    function C(e, t) {
      if (!t) return !1;
      var n = t.getAbsoluteScale(),
        r = n.x,
        o = n.y,
        a = t.content.getBoundingClientRect(),
        i = a.height,
        l = a.width;
      return (
        (e.getX() === 0 && e.getY() === 0) ||
        (e.getX() === 0 && e.getY() === i / o) ||
        (e.getX() === l / r && e.getY() === 0) ||
        (e.getX() === l / r && e.getY() === i / o)
      );
    }
    function b(t) {
      if (
        !(t instanceof o("WAWebMediaEditorLayersShape").ShapeLayer) ||
        t.isBlur() ||
        t.isLine() ||
        t.isArrow()
      )
        return 0;
      var n = t.getStrokeColor().getAlpha() > 0 ? t.getStrokeWidth() / 2 : 0;
      return e + n;
    }
    function v(e, t, n) {
      var r, a;
      if (
        e instanceof o("WAWebMediaEditorLayersShape").ShapeLayer &&
        (e.isLine() || e.isArrow())
      ) {
        var i,
          l,
          c,
          d,
          m = Math.min(e.getWidth(), e.getHeight()),
          p = m / s + e.getStrokeWidth() + u,
          _ = (i = t == null ? void 0 : t.getX()) != null ? i : e.getX(),
          f = (l = t == null ? void 0 : t.getY()) != null ? l : e.getY();
        return {
          x: _ - p,
          y: f - p,
          width:
            ((c = t == null ? void 0 : t.getWidth()) != null
              ? c
              : e.getWidth()) +
            p * 2,
          height:
            ((d = t == null ? void 0 : t.getHeight()) != null
              ? d
              : e.getHeight()) +
            p * 2,
        };
      }
      var g = b(e),
        h = n.x > 0 ? g / n.x : 0,
        y = n.y > 0 ? g / n.y : 0;
      return {
        x: 0 - h,
        y: 0 - y,
        width:
          ((r = t == null ? void 0 : t.getWidth()) != null ? r : e.getWidth()) +
          h * 2,
        height:
          ((a = t == null ? void 0 : t.getHeight()) != null
            ? a
            : e.getHeight()) +
          y * 2,
      };
    }
    function S(e) {
      var t = e.parent,
        n = e.width(),
        o = e.height(),
        a = Math.abs(e.scaleX()),
        i = Math.abs(e.scaleY()),
        l = Math.abs(a - 1) > c ? n * a : n,
        s = Math.abs(i - 1) > c ? o * i : o,
        u = R(e, { x: n / 2, y: o / 2 }),
        d = R(t, u),
        m = t.rotation() + e.rotation();
      return (
        t.x(d.x),
        t.y(d.y),
        t.offsetX(l / 2),
        t.offsetY(s / 2),
        t.width(l),
        t.height(s),
        t.rotation(m),
        t.scaleX(1),
        t.scaleY(1),
        e.x(0),
        e.y(0),
        e.width(l),
        e.height(s),
        e.rotation(0),
        e.scaleX(1),
        e.scaleY(1),
        r("WAWebMediaEditorGeometryRect").create({
          x: d.x - l / 2,
          y: d.y - s / 2,
          width: l,
          height: s,
          rotation: m,
          scale: { x: 1, y: 1 },
        })
      );
    }
    function R(e, t) {
      var n = e.rotation() * d,
        r = Math.cos(n),
        o = Math.sin(n),
        a = (t.x - e.offsetX()) * e.scaleX(),
        i = (t.y - e.offsetY()) * e.scaleY();
      return { x: e.x() + a * r - i * o, y: e.y() + a * o + i * r };
    }
    ((l.getPointFromStage = _),
      (l.getPointFromGroup = f),
      (l.getRotationFromGroup = g),
      (l.getScaleFromGroup = h),
      (l.isEventOnAnchor = y),
      (l.isStageCorner = C),
      (l.getShapeSelectionPaddingPx = b),
      (l.getSelectionStateRect = v),
      (l.normalizeResizableShapeTransform = S));
  },
  98,
);
