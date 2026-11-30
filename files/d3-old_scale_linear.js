__d(
  "d3-old/scale/linear",
  [
    "d3-old/core/core",
    "d3-old/core/format",
    "d3-old/core/interpolate",
    "d3-old/core/range",
    "d3-old/core/rebind",
    "d3-old/core/uninterpolate",
    "d3-old/scale/bilinear",
    "d3-old/scale/nice",
    "d3-old/scale/polylinear",
    "d3-old/scale/scale",
  ],
  function (t, n, r, o, a, i) {
    var e = n("d3-old/scale/bilinear")._bilinear,
      l = n("d3-old/scale/polylinear")._polylinear,
      s = n("d3-old/core/uninterpolate")._uninterpolateClamp,
      u = n("d3-old/core/uninterpolate")._uninterpolateNumber,
      c = n("d3-old/scale/nice")._nice,
      d = n("d3-old/scale/scale")._scaleExtent,
      m = function () {
        return p([0, 1], [0, 1], n("d3-old/core/interpolate"), !1);
      };
    function p(t, r, o, a) {
      var i = t,
        d = r,
        m = o,
        _ = a,
        g,
        C;
      function b() {
        var t = Math.min(i.length, d.length) > 2 ? l : e,
          r = _ ? s : u;
        return (
          (g = t(i, d, r, m)),
          (C = t(d, i, r, n("d3-old/core/interpolate"))),
          v
        );
      }
      function v(e) {
        return g(e);
      }
      return (
        (v.invert = function (e) {
          return C(e);
        }),
        (v.domain = function (e) {
          return arguments.length ? ((i = e.map(Number)), b()) : i;
        }),
        (v.range = function (e) {
          return arguments.length ? ((d = e), b()) : d;
        }),
        (v.rangeRound = function (e) {
          return v.range(e).interpolate(n("d3-old/core/interpolate").round);
        }),
        (v.clamp = function (e) {
          return arguments.length ? ((_ = e), b()) : _;
        }),
        (v.interpolate = function (e) {
          return arguments.length ? ((m = e), b()) : m;
        }),
        (v.ticks = function (e) {
          return h(i, e);
        }),
        (v.tickFormat = function (e) {
          return y(i, e);
        }),
        (v.nice = function () {
          return (c(i, f), b());
        }),
        (v.copy = function () {
          return p(i, d, m, _);
        }),
        b()
      );
    }
    function _(e, t) {
      return n("d3-old/core/rebind")(
        e,
        t,
        "range",
        "rangeRound",
        "interpolate",
        "clamp",
      );
    }
    function f(e) {
      var t = Math.pow(10, Math.round(Math.log(e) / Math.LN10) - 1);
      return (
        t && {
          floor: function (n) {
            return Math.floor(n / t) * t;
          },
          ceil: function (n) {
            return Math.ceil(n / t) * t;
          },
        }
      );
    }
    function g(e, t) {
      var n = d(e),
        r = n[1] - n[0],
        o = Math.pow(10, Math.floor(Math.log(r / t) / Math.LN10)),
        a = (t / r) * o;
      return (
        a <= 0.15 ? (o *= 10) : a <= 0.35 ? (o *= 5) : a <= 0.75 && (o *= 2),
        (n[0] = Math.ceil(n[0] / o) * o),
        (n[1] = Math.floor(n[1] / o) * o + o * 0.5),
        (n[2] = o),
        n
      );
    }
    function h(e, t) {
      return n("d3-old/core/range").apply(n("d3-old/core/core"), g(e, t));
    }
    function y(e, t) {
      return n("d3-old/core/format")(
        ",." +
          Math.max(0, -Math.floor(Math.log(g(e, t)[2]) / Math.LN10 + 0.01)) +
          "f",
      );
    }
    ((m._linearTicks = h),
      (m._linearTickFormat = y),
      (m._linearNice = f),
      (m._linearRebind = _),
      (a.exports = m));
  },
  null,
);
