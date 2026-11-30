__d(
  "d3-old/core/hcl",
  [
    "d3-old/core/color",
    "d3-old/core/core",
    "d3-old/core/lab",
    "d3-old/core/rgb",
  ],
  function (t, n, r, o, a, i) {
    var e = n("d3-old/core/color")._Color,
      l = n("d3-old/core/core")._radians,
      s = function (t, r, o) {
        return arguments.length === 1
          ? t instanceof c
            ? u(t.h, t.c, t.l)
            : t instanceof n("d3-old/core/lab")._Lab
              ? n("d3-old/core/lab")._hcl(t.l, t.a, t.b)
              : n("d3-old/core/lab")._hcl(
                  (t = n("d3-old/core/rgb")._lab(
                    (t = n("d3-old/core/rgb")(t)).r,
                    t.g,
                    t.b,
                  )).l,
                  t.a,
                  t.b,
                )
          : u(+t, +r, +o);
      };
    function u(e, t, n) {
      return new c(e, t, n);
    }
    function c(e, t, n) {
      ((this.h = e), (this.c = t), (this.l = n));
    }
    var d = (c.prototype = new e());
    ((d.brighter = function (e) {
      return u(
        this.h,
        this.c,
        Math.min(
          100,
          this.l + n("d3-old/core/lab")._K * (arguments.length ? e : 1),
        ),
      );
    }),
      (d.darker = function (e) {
        return u(
          this.h,
          this.c,
          Math.max(
            0,
            this.l - n("d3-old/core/lab")._K * (arguments.length ? e : 1),
          ),
        );
      }),
      (d.rgb = function () {
        return m(this.h, this.c, this.l).rgb();
      }));
    function m(e, t, r) {
      return n("d3-old/core/lab")._lab(
        r,
        Math.cos((e *= l)) * t,
        Math.sin(e) * t,
      );
    }
    ((s._Hcl = c), (s._hcl = u), (s._lab = m), (a.exports = s));
  },
  null,
);
