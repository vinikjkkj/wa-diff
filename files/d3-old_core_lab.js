__d(
  "d3-old/core/lab",
  [
    "d3-old/core/color",
    "d3-old/core/hcl",
    "d3-old/core/rgb",
    "d3-old/core/xyz",
  ],
  function (t, n, r, o, a, i) {
    var e = n("d3-old/core/color")._Color,
      l = n("d3-old/core/xyz")._rgb,
      s = function (t, r, o) {
        return arguments.length === 1
          ? t instanceof c
            ? u(t.l, t.a, t.b)
            : t instanceof n("d3-old/core/hcl")._Hcl
              ? n("d3-old/core/hcl")._lab(t.l, t.c, t.h)
              : n("d3-old/core/rgb")._lab(
                  (t = n("d3-old/core/rgb")(t)).r,
                  t.g,
                  t.b,
                )
          : u(+t, +r, +o);
      };
    function u(e, t, n) {
      return new c(e, t, n);
    }
    function c(e, t, n) {
      ((this.l = e), (this.a = t), (this.b = n));
    }
    var d = 18,
      m = 0.95047,
      p = 1,
      _ = 1.08883,
      f = (c.prototype = new e());
    ((f.brighter = function (e) {
      return u(
        Math.min(100, this.l + d * (arguments.length ? e : 1)),
        this.a,
        this.b,
      );
    }),
      (f.darker = function (e) {
        return u(
          Math.max(0, this.l - d * (arguments.length ? e : 1)),
          this.a,
          this.b,
        );
      }),
      (f.rgb = function () {
        return g(this.l, this.a, this.b);
      }));
    function g(e, t, r) {
      var o = (e + 16) / 116,
        a = o + t / 500,
        i = o - r / 200;
      return (
        (a = y(a) * m),
        (o = y(o) * p),
        (i = y(i) * _),
        n("d3-old/core/rgb")._rgb(
          l(3.2404542 * a - 1.5371385 * o - 0.4985314 * i),
          l(-0.969266 * a + 1.8760108 * o + 0.041556 * i),
          l(0.0556434 * a - 0.2040259 * o + 1.0572252 * i),
        )
      );
    }
    function h(e, t, r) {
      return n("d3-old/core/hcl")._hcl(
        (Math.atan2(r, t) / Math.PI) * 180,
        Math.sqrt(t * t + r * r),
        e,
      );
    }
    function y(e) {
      return e > 0.206893034 ? e * e * e : (e - 4 / 29) / 7.787037;
    }
    ((s._K = d),
      (s._X = m),
      (s._Y = p),
      (s._Z = _),
      (s._Lab = c),
      (s._lab = u),
      (s._rgb = g),
      (s._hcl = h),
      (a.exports = s));
  },
  null,
);
