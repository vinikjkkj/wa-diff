__d(
  "d3-old/core/hsl",
  ["d3-old/core/color", "d3-old/core/rgb"],
  function (t, n, r, o, a, i) {
    var e = n("d3-old/core/color")._Color,
      l = function (t, r, o) {
        return arguments.length === 1
          ? t instanceof u
            ? s(t.h, t.s, t.l)
            : n("d3-old/core/rgb")._parse("" + t, n("d3-old/core/rgb")._hsl, s)
          : s(+t, +r, +o);
      };
    function s(e, t, n) {
      return new u(e, t, n);
    }
    function u(e, t, n) {
      ((this.h = e), (this.s = t), (this.l = n));
    }
    var c = (u.prototype = new e());
    ((c.brighter = function (e) {
      var t = Math.pow(0.7, arguments.length ? e : 1);
      return s(this.h, this.s, this.l / t);
    }),
      (c.darker = function (e) {
        var t = Math.pow(0.7, arguments.length ? e : 1);
        return s(this.h, this.s, t * this.l);
      }),
      (c.rgb = function () {
        return d(this.h, this.s, this.l);
      }));
    function d(e, t, r) {
      var o,
        a,
        i = e % 360,
        l = i < 0 ? i + 360 : i,
        s = t < 0 ? 0 : t > 1 ? 1 : t,
        u = r < 0 ? 0 : r > 1 ? 1 : r;
      ((a = u <= 0.5 ? u * (1 + s) : u + s - u * s), (o = 2 * u - a));
      function c(e) {
        var t = e > 360 ? e - 360 : e < 0 ? e + 360 : e;
        return t < 60
          ? o + ((a - o) * t) / 60
          : t < 180
            ? a
            : t < 240
              ? o + ((a - o) * (240 - t)) / 60
              : o;
      }
      function d(e) {
        return Math.round(c(e) * 255);
      }
      return n("d3-old/core/rgb")._rgb(d(l + 120), d(l), d(l - 120));
    }
    ((l._hsl = s), (l._rgb = d), (a.exports = l));
  },
  null,
);
