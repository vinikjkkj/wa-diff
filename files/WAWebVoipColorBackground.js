__d(
  "WAWebVoipColorBackground",
  ["WALogger", "WAPromiseTimeout", "err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = [
        "white",
        "silver",
        "light_gray",
        "steel_blue",
        "taupe",
        "blue_gray",
        "dark_gray",
        "charcoal",
        "light_blue",
        "aqua",
        "mint",
        "light_green",
        "light_yellow",
        "pink",
        "orchid",
        "lavender",
        "blue",
        "ocean",
        "emerald",
        "olive",
        "mustard",
        "raspberry",
        "plum",
        "violet",
      ],
      u = "emerald",
      c = {
        aqua: "#6ec3d4",
        blue: "#3f70ac",
        blue_gray: "#55626f",
        charcoal: "#2e404a",
        dark_gray: "#4e4b4b",
        emerald: "#2e7553",
        lavender: "#d7d2f7",
        light_blue: "#afd0f4",
        light_gray: "#c0c1c4",
        light_green: "#c8da9f",
        light_yellow: "#f7e9a8",
        mint: "#7acba5",
        mustard: "#7d671b",
        ocean: "#297a8b",
        olive: "#657c34",
        orchid: "#e2b8e8",
        pink: "#f9bdc7",
        plum: "#83458d",
        raspberry: "#953c5e",
        silver: "#d9dade",
        steel_blue: "#7e90a3",
        taupe: "#847679",
        violet: "#5e53a7",
        white: "#f5f1eb",
      },
      d = "color:",
      m = 640,
      p = 360,
      _ = 0.38,
      f = 0.05,
      g = 0.6,
      h = 0.12,
      y = 0.9,
      C = 1e4,
      b = [1, 3, 5],
      v = 255,
      S = [0.2126, 0.7152, 0.0722],
      R = 0.04045,
      L = 12.92,
      E = 0.055,
      k = 2.4,
      I = 0.05,
      T = new Map();
    function D(e) {
      return e.startsWith(d);
    }
    function x(e) {
      return "" + d + e;
    }
    function $(e) {
      return D(e) ? F(e.slice(d.length)) : null;
    }
    function P(e) {
      return typeof e == "string" ? F(e) : null;
    }
    function N(e) {
      var t = O(e),
        n = t.center,
        r = t.edge,
        o = t.middle,
        a = Math.round(_ * 100),
        i = Math.round(g * 100);
      return (
        "radial-gradient(ellipse at 50% " +
        a +
        "%, " +
        n +
        " 0%, " +
        o +
        " " +
        i +
        "%, " +
        r +
        " 100%)"
      );
    }
    function M(e) {
      var t = B(c[e]),
        n = (t + I) / I,
        r = (1 + I) / (t + I);
      return n > r;
    }
    function w(e) {
      var t = T.get(e);
      if (t != null) return t;
      var n = o("WAPromiseTimeout").promiseTimeout(
        A(e),
        C,
        "color background: took over " + C + " ms",
      );
      return (
        T.set(e, n),
        n.catch(function () {
          T.get(e) === n && T.delete(e);
        }),
        n
      );
    }
    async function A(t) {
      var n = self.performance.now(),
        a = self.OffscreenCanvas;
      if (typeof a != "function")
        throw r("err")("color background: no OffscreenCanvas");
      var i = new a(m, p),
        l = i.getContext("2d");
      if (l == null) throw r("err")("color background: no 2d context");
      var s = O(t),
        u = s.center,
        c = s.edge,
        d = s.middle,
        f = p * _;
      (l.translate(m / 2, f),
        l.scale((Math.SQRT2 * m) / 2, Math.SQRT2 * (p - f)));
      var h = l.createRadialGradient(0, 0, 0, 0, 0, 1);
      (h.addColorStop(0, u),
        h.addColorStop(g, d),
        h.addColorStop(1, c),
        (l.fillStyle = h),
        l.fillRect(-1, -1, 2, 2));
      var C = await i.convertToBlob({ quality: y, type: "image/jpeg" });
      return (
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [effects] color background ",
              ": ",
              " ms, ",
              " bytes",
            ])),
          t,
          Math.round(self.performance.now() - n),
          C.size,
        ),
        { columns: 1, rows: 1, tiles: [C] }
      );
    }
    function F(e) {
      var t;
      return (t = s.find(function (t) {
        return t === e;
      })) != null
        ? t
        : null;
    }
    function O(e) {
      var t = c[e];
      return { center: W(t, 255, f), edge: W(t, 0, h), middle: t };
    }
    function B(e) {
      return b.reduce(function (t, n, r) {
        var o = parseInt(e.slice(n, n + 2), 16) / v,
          a = o <= R ? o / L : Math.pow((o + E) / (1 + E), k);
        return t + S[r] * a;
      }, 0);
    }
    function W(e, t, n) {
      var r = b.map(function (r) {
        var o = parseInt(e.slice(r, r + 2), 16);
        return Math.round(o + (t - o) * n)
          .toString(16)
          .padStart(2, "0");
      });
      return "#" + r.join("");
    }
    ((l.BACKGROUND_COLORS = s),
      (l.DEFAULT_BACKGROUND_COLOR = u),
      (l.isColorBackgroundId = D),
      (l.getColorBackgroundId = x),
      (l.getBackgroundColor = $),
      (l.parseBackgroundColor = P),
      (l.getColorBackgroundGradient = N),
      (l.isColorBackgroundLight = M),
      (l.getColorBackgroundImage = w));
  },
  98,
);
