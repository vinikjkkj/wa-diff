__d(
  "SignalsColor",
  ["invariant", "err"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      return e[e.length - 1] === "%";
    }
    function u(t, n) {
      var r = parseInt(n.r, 10),
        o = parseInt(n.g, 10),
        a = parseInt(n.b, 10),
        i = n.a ? parseFloat(n.a) : 1;
      return (
        e(n.r) && (r = Math.round((r * 255) / 100)),
        e(n.g) && (o = Math.round((o * 255) / 100)),
        e(n.b) && (a = Math.round((a * 255) / 100)),
        n.a && e(n.a) && (i /= 100),
        new p({ a: i, b: a, g: o, r: r, type: t })
      );
    }
    function c(e) {
      return new p({
        a: e.a ? parseInt(e.a + e.a, 16) / 255 : 1,
        b: parseInt(e.b + e.b, 16),
        g: parseInt(e.g + e.g, 16),
        r: parseInt(e.r + e.r, 16),
        type: "rgba",
      });
    }
    function d(e) {
      return new p({
        a: e.a ? parseInt(e.a, 16) / 255 : 1,
        b: parseInt(e.b, 16),
        g: parseInt(e.g, 16),
        r: parseInt(e.r, 16),
        type: "rgba",
      });
    }
    var m = {
        HEX3: {
          test: /^#([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])?$/,
          translate: c,
        },
        HEX6: {
          test: /^#([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})?$/,
          translate: d,
        },
        HSLA: {
          test: /^(?:(?:hsl\()|(?:hsla\())\s*([0-9]+%?)\s*,\s*([0-9]+%?)\s*,\s*([0-9]+%?)\s*(?:,\s*([0-9.]+%?)\s*)?\)$/i,
          translate: u.bind(null, "hsla"),
        },
        RGBA: {
          test: /^(?:(?:rgb\()|(?:rgba\())\s*([0-9]+%?)\s*,\s*([0-9]+%?)\s*,\s*([0-9]+%?)\s*(?:,\s*([0-9.]+%?)\s*)?\)$/i,
          translate: u.bind(null, "rgba"),
        },
      },
      p = (function () {
        function e(e) {
          var t = e.a,
            n = e.b,
            r = e.g,
            o = e.r,
            a = e.type;
          ((this.type = a),
            (this.r = o),
            (this.g = r),
            (this.b = n),
            (this.a = t));
        }
        var t = e.prototype;
        return (
          (t.toString = function () {
            var e = this.a,
              t = this.b,
              n = this.g,
              r = this.r,
              o = this.type;
            return o + "(" + r + ", " + n + ", " + t + ", " + e + ")";
          }),
          (e.scaleColor = function (n, o, a) {
            if (n.type !== o.type)
              throw r("err")(
                "start and end types are not the same.  Feel free add the ability to do this.",
              );
            return new e({
              a: n.a + (o.a - n.a) * a,
              b: Math.round(n.b + (o.b - n.b) * a),
              g: Math.round(n.g + (o.g - n.g) * a),
              r: Math.round(n.r + (o.r - n.r) * a),
              type: n.type,
            });
          }),
          (e.parseColor = function (t) {
            var e = t.trim(),
              n = null;
            for (var r in m)
              if (((n = m[r].test.exec(e)), n))
                return (
                  n[1] || s(0, 5357),
                  n[2] || s(0, 5358),
                  n[3] || s(0, 5359),
                  m[r].translate({ a: n[4], b: n[3], g: n[2], r: n[1] })
                );
            return null;
          }),
          (e.makeTween = function (n, r) {
            var t = typeof n == "string" ? e.parseColor(n) : n,
              o = typeof r == "string" ? e.parseColor(r) : r;
            return (
              t || s(0, 5360),
              o || s(0, 5361),
              e.scaleColor.bind(e, t, o)
            );
          }),
          e
        );
      })();
    l.default = p;
  },
  98,
);
