__d(
  "d3-old/core/interpolate",
  [
    "d3-old/core/color",
    "d3-old/core/hcl",
    "d3-old/core/hsl",
    "d3-old/core/lab",
    "d3-old/core/rgb",
    "d3-old/core/transform",
  ],
  function (t, n, r, o, a, i) {
    var e = n("d3-old/core/rgb")._hex,
      l = n("d3-old/core/hsl")._rgb,
      s = n("d3-old/core/lab")._rgb,
      u = n("d3-old/core/hcl")._lab,
      c = n("d3-old/core/rgb")._names,
      d = n("d3-old/core/color")._Color,
      m = function (t, n) {
        for (
          var e = m.interpolators.length, r;
          --e >= 0 && !(r = m.interpolators[e](t, n));
        );
        return r;
      };
    ((m.number = function (e, t) {
      var n = t - e;
      return function (t) {
        return e + n * t;
      };
    }),
      (m.round = function (e, t) {
        var n = t - e;
        return function (t) {
          return Math.round(e + n * t);
        };
      }),
      (m.string = function (e, t) {
        var n,
          r,
          o,
          a = 0,
          i = 0,
          l = [],
          s = [],
          u,
          c;
        for (p.lastIndex = 0, r = 0; (n = p.exec(t)); ++r)
          (n.index && l.push(t.substring(a, (i = n.index))),
            s.push({ i: l.length, x: n[0] }),
            l.push(null),
            (a = p.lastIndex));
        for (
          a < t.length && l.push(t.substring(a)), r = 0, u = s.length;
          (n = p.exec(e)) && r < u;
          ++r
        )
          if (((c = s[r]), c.x == n[0])) {
            if (c.i)
              if (l[c.i + 1] == null)
                for (l[c.i - 1] += c.x, l.splice(c.i, 1), o = r + 1; o < u; ++o)
                  s[o].i--;
              else
                for (
                  l[c.i - 1] += c.x + l[c.i + 1], l.splice(c.i, 2), o = r + 1;
                  o < u;
                  ++o
                )
                  s[o].i -= 2;
            else if (l[c.i + 1] == null) l[c.i] = c.x;
            else
              for (
                l[c.i] = c.x + l[c.i + 1], l.splice(c.i + 1, 1), o = r + 1;
                o < u;
                ++o
              )
                s[o].i--;
            (s.splice(r, 1), u--, r--);
          } else c.x = m.number(parseFloat(n[0]), parseFloat(c.x));
        for (; r < u; )
          ((c = s.pop()),
            l[c.i + 1] == null
              ? (l[c.i] = c.x)
              : ((l[c.i] = c.x + l[c.i + 1]), l.splice(c.i + 1, 1)),
            u--);
        return l.length === 1
          ? l[0] == null
            ? s[0].x
            : function () {
                return t;
              }
          : function (e) {
              for (r = 0; r < u; ++r) l[(c = s[r]).i] = c.x(e);
              return l.join("");
            };
      }),
      (m.transform = function (e, t) {
        var r = [],
          o = [],
          a,
          i = n("d3-old/core/transform")(e),
          l = n("d3-old/core/transform")(t),
          s = i.translate,
          u = l.translate,
          c = i.rotate,
          d = l.rotate,
          p = i.skew,
          _ = l.skew,
          f = i.scale,
          g = l.scale;
        return (
          s[0] != u[0] || s[1] != u[1]
            ? (r.push("translate(", null, ",", null, ")"),
              o.push(
                { i: 1, x: m.number(s[0], u[0]) },
                { i: 3, x: m.number(s[1], u[1]) },
              ))
            : u[0] || u[1]
              ? r.push("translate(" + u + ")")
              : r.push(""),
          c != d
            ? (c - d > 180 ? (d += 360) : d - c > 180 && (c += 360),
              o.push({
                i: r.push(r.pop() + "rotate(", null, ")") - 2,
                x: m.number(c, d),
              }))
            : d && r.push(r.pop() + "rotate(" + d + ")"),
          p != _
            ? o.push({
                i: r.push(r.pop() + "skewX(", null, ")") - 2,
                x: m.number(p, _),
              })
            : _ && r.push(r.pop() + "skewX(" + _ + ")"),
          f[0] != g[0] || f[1] != g[1]
            ? ((a = r.push(r.pop() + "scale(", null, ",", null, ")")),
              o.push(
                { i: a - 4, x: m.number(f[0], g[0]) },
                { i: a - 2, x: m.number(f[1], g[1]) },
              ))
            : (g[0] != 1 || g[1] != 1) && r.push(r.pop() + "scale(" + g + ")"),
          (a = o.length),
          function (e) {
            for (var t = -1, n; ++t < a; ) r[(n = o[t]).i] = n.x(e);
            return r.join("");
          }
        );
      }),
      (m.rgb = function (t, r) {
        var o = n("d3-old/core/rgb")(t),
          a = n("d3-old/core/rgb")(r),
          i = o.r,
          l = o.g,
          s = o.b,
          u = a.r - i,
          c = a.g - l,
          d = a.b - s;
        return function (t) {
          return (
            "#" +
            e(Math.round(i + u * t)) +
            e(Math.round(l + c * t)) +
            e(Math.round(s + d * t))
          );
        };
      }),
      (m.hsl = function (e, t) {
        var r = n("d3-old/core/hsl")(e),
          o = n("d3-old/core/hsl")(t),
          a = r.h,
          i = r.s,
          s = r.l,
          u = o.h - a,
          c = o.s - i,
          d = o.l - s;
        return (
          u > 180 ? (u -= 360) : u < -180 && (u += 360),
          function (e) {
            return l(a + u * e, i + c * e, s + d * e) + "";
          }
        );
      }),
      (m.lab = function (e, t) {
        var r = n("d3-old/core/lab")(e),
          o = n("d3-old/core/lab")(t),
          a = r.l,
          i = r.a,
          l = r.b,
          u = o.l - a,
          c = o.a - i,
          d = o.b - l;
        return function (e) {
          return s(a + u * e, i + c * e, l + d * e) + "";
        };
      }),
      (m.hcl = function (e, t) {
        var r = n("d3-old/core/hcl")(e),
          o = n("d3-old/core/hcl")(t),
          a = r.h,
          i = r.c,
          l = r.l,
          s = o.h - a,
          c = o.c - i,
          d = o.l - l;
        return (
          s > 180 ? (s -= 360) : s < -180 && (s += 360),
          function (e) {
            return u(a + s * e, i + c * e, l + d * e) + "";
          }
        );
      }),
      (m.array = function (e, t) {
        var n = [],
          r = [],
          o = e.length,
          a = t.length,
          i = Math.min(e.length, t.length),
          l;
        for (l = 0; l < i; ++l) n.push(m(e[l], t[l]));
        for (; l < o; ++l) r[l] = e[l];
        for (; l < a; ++l) r[l] = t[l];
        return function (e) {
          for (l = 0; l < i; ++l) r[l] = n[l](e);
          return r;
        };
      }),
      (m.object = function (e, t) {
        var n = {},
          r = {},
          o;
        for (o in e) o in t ? (n[o] = _(o)(e[o], t[o])) : (r[o] = e[o]);
        for (o in t) o in e || (r[o] = t[o]);
        return function (e) {
          for (o in n) r[o] = n[o](e);
          return r;
        };
      }));
    var p = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g;
    function _(e) {
      return e == "transform" ? m.transform : m;
    }
    ((m.interpolators = [
      m.object,
      function (e, t) {
        return t instanceof Array && m.array(e, t);
      },
      function (e, t) {
        return (
          (typeof e == "string" || typeof t == "string") &&
          m.string(e + "", t + "")
        );
      },
      function (e, t) {
        return (
          (typeof t == "string"
            ? c.has(t) || /^(#|rgb\(|hsl\()/.test(t)
            : t instanceof d) && m.rgb(e, t)
        );
      },
      function (e, t) {
        var n = +e,
          r = +t;
        return !isNaN(n) && !isNaN(r) && m.number(n, r);
      },
    ]),
      (m._interpolateByName = _),
      (a.exports = m));
  },
  null,
);
