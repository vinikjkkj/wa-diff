__d(
  "KeyframesTween",
  ["invariant", "CubicBezier", "KeyframesPathUtils", "KeyframesSchema"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      return e;
    }
    function u(e) {
      return { x: e.x(), y: e.y() };
    }
    function c(e) {
      return {
        red: e.red(),
        green: e.green(),
        blue: e.blue(),
        alpha: e.alpha(),
      };
    }
    function d(e) {
      for (var t = e.valuesLength(), n = [], r = 0; r < t; r++)
        n.push(e.values(r));
      return n;
    }
    function m(e) {
      for (var t = e.colorsLength(), n = [], r = 0; r < t; r++)
        n.push(c(e.colors(r)));
      return n;
    }
    function p(e) {
      var t = e.control1(),
        n = e.control2();
      return {
        type: e.type(),
        point: u(e.point()),
        control1: t ? u(t) : null,
        control2: n ? u(n) : null,
      };
    }
    function _(e) {
      for (var t = [], n = 0; n < e.commandsLength(); n++)
        t.push(p(e.commands(n)));
      return t;
    }
    function f(e, t) {
      return e >= t.keyframes(t.keyframesLength() - 1)
        ? 1
        : e < t.keyframes(0)
          ? -1
          : 0;
    }
    function g(e, t) {
      if (f(e, t) !== 0) return null;
      for (var n = 0, r = t.keyframesLength() - 1; n + 1 < r; ) {
        var o = Math.floor((r - n) / 2 + n);
        t.keyframes(o) < e ? (n = o) : (r = o);
      }
      return n;
    }
    function h(e, t, n) {
      var a = t.tweens(n),
        i = a.type();
      if (i === o("KeyframesSchema").TweenType.Hold) return 0;
      var l = (e - t.keyframes(n)) / (t.keyframes(n + 1) - t.keyframes(n));
      switch (i) {
        case o("KeyframesSchema").TweenType.Linear:
          return l;
        case o("KeyframesSchema").TweenType.Bezier:
        default:
          return new (r("CubicBezier"))(
            [a.control1().x(), a.control1().y()],
            [a.control2().x(), a.control2().y()],
          ).solve(l);
      }
    }
    var y = function (t, n, r) {
        return t * (r - n) + n;
      },
      C = function (t, n, r) {
        for (var e = n.valuesLength(), o = [], a = 0; a < e; a++)
          o.push(y(t, n.values(a), r.values(a)));
        return o;
      },
      b = function (t, n, r) {
        return { x: y(t, n.x(), r.x()), y: y(t, n.y(), r.y()) };
      },
      v = function (t, n, r) {
        return n && r ? b(t, n, r) : null;
      },
      S = function (t, n, r) {
        return {
          red: y(t, n.red(), r.red()),
          green: y(t, n.green(), r.green()),
          blue: y(t, n.blue(), r.blue()),
          alpha: y(t, n.alpha(), r.alpha()),
        };
      },
      R = function (t, n, r) {
        for (var e = n.colorsLength(), o = [], a = 0; a < e; a++)
          o.push(S(t, n.colors(a), r.colors(a)));
        return o;
      },
      L = function (t, n, r) {
        for (var e = [], o = 0; o < n.commandsLength(); o++) {
          var a = n.commands(o),
            i = r.commands(o);
          e.push({
            type: a.type(),
            point: b(t, a.point(), i.point()),
            control1: v(t, a.control1(), i.control1()),
            control2: v(t, a.control2(), i.control2()),
          });
        }
        return e;
      };
    function E(e, t, n, r) {
      var o = g(n, r);
      o != null || s(0, 2829);
      var a = h(n, r, o);
      switch (a) {
        case 0:
          return t(r.values(o));
        case 1:
          return t(r.values(o + 1));
        default:
          return e(a, r.values(o), r.values(o + 1));
      }
    }
    var k = E.bind(null, y, e),
      I = E.bind(null, C, d),
      T = E.bind(null, b, u),
      D = E.bind(null, S, c),
      x = E.bind(null, R, m),
      $ = E.bind(null, L, _);
    function P(e, t, n, r) {
      if (t.keyframesLength())
        switch (f(e, t)) {
          case -1:
            return r(t.values(0));
          case 1:
            return r(t.values(t.valuesLength() - 1));
          case 0:
            return n(e, t);
        }
      return r(t.value());
    }
    var N = function (n, r) {
        return P(n, r, k, e);
      },
      M = function (t, n) {
        return P(t, n, I, d);
      },
      w = function (t, n) {
        return P(t, n, T, u);
      },
      A = function (t, n) {
        return P(t, n, D, c);
      },
      F = function (t, n) {
        return P(t, n, x, m);
      },
      O = function (t, n) {
        return P(t, n, $, _);
      };
    function B(e, t, n) {
      return {
        x: o("KeyframesPathUtils").interpolateLinear(e, t.x, n.x),
        y: o("KeyframesPathUtils").interpolateLinear(e, t.y, n.y),
      };
    }
    function W(e, t, n, r) {
      var a = e * e,
        i = 1 - e,
        l = i * i;
      return {
        x: o("KeyframesPathUtils").interpolateQuad(e, a, i, l, t.x, r.x, n.x),
        y: o("KeyframesPathUtils").interpolateQuad(e, a, i, l, t.y, r.y, n.y),
      };
    }
    function q(e, t, n, r, a) {
      var i = e * e,
        l = 1 - e,
        s = l * l;
      return {
        x: o("KeyframesPathUtils").interpolateCubic(
          e,
          i,
          l,
          s,
          t.x,
          r.x,
          a.x,
          n.x,
        ),
        y: o("KeyframesPathUtils").interpolateCubic(
          e,
          i,
          l,
          s,
          t.y,
          r.y,
          a.y,
          n.y,
        ),
      };
    }
    function U(e, t, n) {
      var r = h(e, t, n),
        a = t.value(),
        i = u(a.commands(n).point()),
        l = p(a.commands(n + 1));
      switch (l.type) {
        case o("KeyframesSchema").CommandType.LineTo:
          return B(r, i, l.point);
        case o("KeyframesSchema").CommandType.QuadTo:
          return (l.control1 || s(0, 2830), W(r, i, l.point, l.control1));
        case o("KeyframesSchema").CommandType.CubicTo:
          return (
            (l.control1 && l.control2) || s(0, 2831),
            q(r, i, l.point, l.control1, l.control2)
          );
        default: {
          var c = new Error("Unrecognized segment type " + l.type);
          throw (c.stack, c);
        }
      }
    }
    function V(e, t) {
      switch (f(e, t)) {
        case -1:
          return u(t.value().commands(0).point());
        case 1:
          var n = t.value();
          return u(n.commands(n.commandsLength() - 1).point());
        default:
          var r = g(e, t);
          return (r != null || s(0, 2832), U(e, t, r));
      }
    }
    ((l.maybeTweenPoint2 = w),
      (l.maybeTweenColor = A),
      (l.maybeTweenColorArray = F),
      (l.maybeTweenScalar = N),
      (l.maybeTweenScalarArray = M),
      (l.maybeTweenPath = O),
      (l.tweenPointOnPath = V));
  },
  98,
);
