__d(
  "WAWebVoipGridTileFlipUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 250,
      l = 200,
      s = 0.04,
      u = "cubic-bezier(0.2, 0, 0, 1)";
    function c(e, t, n) {
      if (n == null) return e;
      var r = t.width > 0 ? e.width / t.width : 1,
        o = t.height > 0 ? e.height / t.height : 1;
      return {
        height: n.height * o,
        left: e.left - (t.left - n.left),
        top: e.top - (t.top - n.top),
        width: n.width * r,
      };
    }
    function d(e) {
      return {
        height: e.offsetHeight,
        left: e.offsetLeft,
        top: e.offsetTop,
        width: e.offsetWidth,
      };
    }
    function m(e, t) {
      return (
        t != null &&
        e.height === t.height &&
        e.left === t.left &&
        e.top === t.top &&
        e.width === t.width
      );
    }
    function p(e) {
      var t = e.getBoundingClientRect(),
        n = t.height,
        r = t.left,
        o = t.top,
        a = t.width;
      return { height: n, left: r, top: o, width: a };
    }
    function _(e) {
      return e.animate(
        [
          {
            opacity: 0,
            transform:
              "translate(" +
              e.offsetWidth * s +
              "px, " +
              e.offsetHeight * s +
              "px) scale(" +
              (1 - 2 * s) +
              ")",
            transformOrigin: "top left",
          },
          { opacity: 1, transform: "none", transformOrigin: "top left" },
        ],
        { duration: l, easing: u },
      );
    }
    function f(t, n, r, o) {
      var a = n.left - r.left,
        i = n.top - r.top,
        l = r.width > 0 ? n.width / r.width : 1,
        s = r.height > 0 ? n.height / r.height : 1,
        c = o < 1;
      if (
        !c &&
        Math.abs(a) < 1 &&
        Math.abs(i) < 1 &&
        Math.abs(l - 1) < 0.01 &&
        Math.abs(s - 1) < 0.01
      )
        return null;
      var d = {
          transform:
            "translate(" + a + "px, " + i + "px) scale(" + l + ", " + s + ")",
          transformOrigin: "top left",
        },
        m = { transform: "none", transformOrigin: "top left" };
      return t.animate(
        c
          ? [
              babelHelpers.extends({}, d, { opacity: o }),
              babelHelpers.extends({}, m, { opacity: 1 }),
            ]
          : [d, m],
        { duration: e, easing: u },
      );
    }
    ((i.toPaintedRect = c),
      (i.readLayoutBox = d),
      (i.isSameRect = m),
      (i.readRect = p),
      (i.animateEnter = _),
      (i.animateMove = f));
  },
  66,
);
