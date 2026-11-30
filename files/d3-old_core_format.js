__d(
  "d3-old/core/format",
  [
    "d3-old/core/format-en_US",
    "d3-old/core/formatPrefix",
    "d3-old/core/identity",
    "d3-old/core/map",
    "d3-old/core/round",
  ],
  function (t, n, r, o, a, i) {
    var e = n("d3-old/core/format-en_US")._decimalPoint,
      l = n("d3-old/core/identity")._identity,
      s = n("d3-old/core/format-en_US")._grouping,
      u = n("d3-old/core/format-en_US")._thousandsSeparator,
      c = function (r) {
        var t = d.exec(r),
          o = t[1] || " ",
          a = t[2] || ">",
          i = t[3] || "",
          l = t[4] || "",
          s = t[5],
          u = +t[6],
          c = t[7],
          p = t[8],
          g = t[9],
          h = 1,
          y = "",
          C = !1;
        switch (
          (p && (p = +p.substring(1)),
          (s || (o === "0" && a === "=")) &&
            ((s = o = "0"), (a = "="), c && (u -= Math.floor((u - 1) / 4))),
          g)
        ) {
          case "n":
            ((c = !0), (g = "g"));
            break;
          case "%":
            ((h = 100), (y = "%"), (g = "f"));
            break;
          case "p":
            ((h = 100), (y = "%"), (g = "r"));
            break;
          case "b":
          case "o":
          case "x":
          case "X":
            l && (l = "0" + g.toLowerCase());
          case "c":
          case "d":
            ((C = !0), (p = 0));
            break;
          case "s":
            ((h = -1), (g = "r"));
            break;
        }
        (l === "#" && (l = ""), g == "r" && !p && (g = "g"));
        var b = m.get(g) || _,
          v = s && c;
        return function (t) {
          if (C && t % 1) return "";
          var r = t < 0 || (t === 0 && 1 / t < 0) ? ((t = -t), "-") : i;
          if (h < 0) {
            var d = n("d3-old/core/formatPrefix")(t, p);
            ((t = d.scale(t)), (y = d.symbol));
          } else t *= h;
          ((t = b(t, p)), !s && c && (t = f(t)));
          var m = l.length + t.length + (v ? 0 : r.length),
            _ = m < u ? new Array((m = u - m + 1)).join(o) : "";
          return (
            v && (t = f(_ + t)),
            e && t.replace(".", e),
            (r += l),
            (a === "<"
              ? r + t + _
              : a === ">"
                ? _ + r + t
                : a === "^"
                  ? _.substring(0, (m >>= 1)) + r + t + _.substring(m)
                  : r + (v ? t : _ + t)) + y
          );
        };
      },
      d =
        /(?:([^{])?([<>=^]))?([+\- ])?(#)?(0)?([0-9]+)?(,)?(\.[0-9]+)?([a-zA-Z%])?/,
      m = n("d3-old/core/map")({
        b: function (t) {
          return t.toString(2);
        },
        c: function (t) {
          return String.fromCharCode(t);
        },
        o: function (t) {
          return t.toString(8);
        },
        x: function (t) {
          return t.toString(16);
        },
        X: function (t) {
          return t.toString(16).toUpperCase();
        },
        g: function (t, n) {
          return t.toPrecision(n);
        },
        e: function (t, n) {
          return t.toExponential(n);
        },
        f: function (t, n) {
          return t.toFixed(n);
        },
        r: function (t, r) {
          return (t = n("d3-old/core/round")(t, p(t, r))).toFixed(
            Math.max(0, Math.min(20, p(t * (1 + 1e-15), r))),
          );
        },
      });
    function p(e, t) {
      return t - (e ? Math.ceil(Math.log(e) / Math.LN10) : 1);
    }
    function _(e) {
      return e + "";
    }
    var f = l;
    if (s) {
      var g = s.length;
      f = function (t) {
        for (
          var e = t.lastIndexOf("."),
            n = e >= 0 ? "." + t.substring(e + 1) : ((e = t.length), ""),
            r = [],
            o = 0,
            a = s[0];
          e > 0 && a > 0;
        )
          (r.push(t.substring((e -= a), e + a)), (a = s[(o = (o + 1) % g)]));
        return r.reverse().join(u || "") + n;
      };
    }
    ((c._precision = p), (a.exports = c));
  },
  null,
);
