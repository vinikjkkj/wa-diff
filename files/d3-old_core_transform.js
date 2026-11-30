__d(
  "d3-old/core/transform",
  ["d3-old/core/core", "d3-old/core/ns"],
  function (t, n, r, o, a, i) {
    var e = n("d3-old/core/core")._document,
      l = 180 / Math.PI,
      s = { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
    function u(e, t) {
      return e[0] * t[0] + e[1] * t[1];
    }
    function c(e) {
      var t = Math.sqrt(u(e, e));
      return (t && ((e[0] /= t), (e[1] /= t)), t);
    }
    function d(e, t, n) {
      return ((e[0] += n * t[0]), (e[1] += n * t[1]), e);
    }
    var m = (function () {
        "use strict";
        function e(e) {
          var t = [e.a, e.b],
            n = [e.c, e.d],
            r = c(t),
            o = u(t, n),
            a = c(d(n, t, -o)) || 0;
          (t[0] * n[1] < n[0] * t[1] &&
            ((t[0] *= -1), (t[1] *= -1), (r *= -1), (o *= -1)),
            (this.rotate =
              (r ? Math.atan2(t[1], t[0]) : Math.atan2(-n[0], n[1])) * l),
            (this.translate = [e.e, e.f]),
            (this.scale = [r, a]),
            (this.skew = a ? Math.atan2(o, a) * l : 0));
        }
        var t = e.prototype;
        return (
          (t.toString = function () {
            return (
              "translate(" +
              this.translate.join(",") +
              ")rotate(" +
              this.rotate +
              ")skewX(" +
              this.skew +
              ")scale(" +
              this.scale.join(",") +
              ")"
            );
          }),
          e
        );
      })(),
      p = function (r) {
        var t = e.createElementNS(n("d3-old/core/ns").prefix.svg, "g");
        return (p = function (n) {
          t.setAttribute("transform", n);
          var e = t.transform.baseVal.consolidate();
          return new m(e ? e.matrix : s);
        })(r);
      };
    a.exports = p;
  },
  null,
);
