__d(
  "d3-old/core/rgb",
  [
    "d3-old/core/color",
    "d3-old/core/hsl",
    "d3-old/core/lab",
    "d3-old/core/map",
    "d3-old/core/xyz",
  ],
  function (t, n, r, o, a, i) {
    var e = n("d3-old/core/color")._Color,
      l = n("d3-old/core/xyz")._lab,
      s = function (t, r, o) {
        return arguments.length === 1
          ? t instanceof c
            ? u(t.r, t.g, t.b)
            : p("" + t, u, n("d3-old/core/hsl")._rgb)
          : u(~~t, ~~r, ~~o);
      };
    function u(e, t, n) {
      return new c(e, t, n);
    }
    function c(e, t, n) {
      ((this.r = e), (this.g = t), (this.b = n));
    }
    var d = (c.prototype = new e());
    ((d.brighter = function (e) {
      var t = Math.pow(0.7, arguments.length ? e : 1),
        n = this.r,
        r = this.g,
        o = this.b,
        a = 30;
      return !n && !r && !o
        ? u(a, a, a)
        : (n && n < a && (n = a),
          r && r < a && (r = a),
          o && o < a && (o = a),
          u(
            Math.min(255, Math.floor(n / t)),
            Math.min(255, Math.floor(r / t)),
            Math.min(255, Math.floor(o / t)),
          ));
    }),
      (d.darker = function (e) {
        var t = Math.pow(0.7, arguments.length ? e : 1);
        return u(
          Math.floor(t * this.r),
          Math.floor(t * this.g),
          Math.floor(t * this.b),
        );
      }),
      (d.hsl = function () {
        return _(this.r, this.g, this.b);
      }),
      (d.toString = function () {
        return "#" + m(this.r) + m(this.g) + m(this.b);
      }));
    function m(e) {
      return e < 16
        ? "0" + Math.max(0, e).toString(16)
        : Math.min(255, e).toString(16);
    }
    function p(e, t, n) {
      var r = 0,
        o = 0,
        a = 0,
        i,
        l,
        s;
      if (((i = /([a-z]+)\((.*)\)/i.exec(e)), i))
        switch (((l = i[2].split(",")), i[1])) {
          case "hsl":
            return n(
              parseFloat(l[0]),
              parseFloat(l[1]) / 100,
              parseFloat(l[2]) / 100,
            );
          case "rgb":
            return t(h(l[0]), h(l[1]), h(l[2]));
        }
      return (s = y.get(e))
        ? t(s.r, s.g, s.b)
        : (e != null &&
            e.charAt(0) === "#" &&
            (e.length === 4
              ? ((r = e.charAt(1)),
                (r += r),
                (o = e.charAt(2)),
                (o += o),
                (a = e.charAt(3)),
                (a += a))
              : e.length === 7 &&
                ((r = e.substring(1, 3)),
                (o = e.substring(3, 5)),
                (a = e.substring(5, 7))),
            (r = parseInt(String(r), 16)),
            (o = parseInt(String(o), 16)),
            (a = parseInt(String(a), 16))),
          t(r, o, a));
    }
    function _(e, t, r) {
      var o = e / 255,
        a = t / 255,
        i = r / 255,
        l = Math.min(o, a, i),
        s = Math.max(o, a, i),
        u = s - l,
        c,
        d,
        m = (s + l) / 2;
      return (
        u
          ? ((d = m < 0.5 ? u / (s + l) : u / (2 - s - l)),
            o == s
              ? (c = (a - i) / u + (a < i ? 6 : 0))
              : a == s
                ? (c = (i - o) / u + 2)
                : (c = (o - a) / u + 4),
            (c *= 60))
          : (d = c = 0),
        n("d3-old/core/hsl")._hsl(c, d, m)
      );
    }
    function f(e, t, r) {
      var o,
        a = g(e),
        i = g(t),
        s = g(r),
        u = l(
          (0.4124564 * a + 0.3575761 * i + 0.1804375 * s) /
            (o = n("d3-old/core/lab"))._X,
        ),
        c = l((0.2126729 * a + 0.7151522 * i + 0.072175 * s) / o._Y),
        d = l((0.0193339 * a + 0.119192 * i + 0.9503041 * s) / o._Z);
      return o._lab(116 * c - 16, 500 * (u - c), 200 * (c - d));
    }
    function g(e) {
      var t = e / 255;
      return t <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
    }
    function h(e) {
      var t = parseFloat(e);
      return e.charAt(e.length - 1) === "%" ? Math.round(t * 2.55) : t;
    }
    var y = n("d3-old/core/map")({
      aliceblue: "#f0f8ff",
      antiquewhite: "#faebd7",
      aqua: "#00ffff",
      aquamarine: "#7fffd4",
      azure: "#f0ffff",
      beige: "#f5f5dc",
      bisque: "#ffe4c4",
      black: "#000000",
      blanchedalmond: "#ffebcd",
      blue: "#0000ff",
      blueviolet: "#8a2be2",
      brown: "#a52a2a",
      burlywood: "#deb887",
      cadetblue: "#5f9ea0",
      chartreuse: "#7fff00",
      chocolate: "#d2691e",
      coral: "#ff7f50",
      cornflowerblue: "#6495ed",
      cornsilk: "#fff8dc",
      crimson: "#dc143c",
      cyan: "#00ffff",
      darkblue: "#00008b",
      darkcyan: "#008b8b",
      darkgoldenrod: "#b8860b",
      darkgray: "#a9a9a9",
      darkgreen: "#006400",
      darkgrey: "#a9a9a9",
      darkkhaki: "#bdb76b",
      darkmagenta: "#8b008b",
      darkolivegreen: "#556b2f",
      darkorange: "#ff8c00",
      darkorchid: "#9932cc",
      darkred: "#8b0000",
      darksalmon: "#e9967a",
      darkseagreen: "#8fbc8f",
      darkslateblue: "#483d8b",
      darkslategray: "#2f4f4f",
      darkslategrey: "#2f4f4f",
      darkturquoise: "#00ced1",
      darkviolet: "#9400d3",
      deeppink: "#ff1493",
      deepskyblue: "#00bfff",
      dimgray: "#696969",
      dimgrey: "#696969",
      dodgerblue: "#1e90ff",
      firebrick: "#b22222",
      floralwhite: "#fffaf0",
      forestgreen: "#228b22",
      fuchsia: "#ff00ff",
      gainsboro: "#dcdcdc",
      ghostwhite: "#f8f8ff",
      gold: "#ffd700",
      goldenrod: "#daa520",
      gray: "#808080",
      green: "#008000",
      greenyellow: "#adff2f",
      grey: "#808080",
      honeydew: "#f0fff0",
      hotpink: "#ff69b4",
      indianred: "#cd5c5c",
      indigo: "#4b0082",
      ivory: "#fffff0",
      khaki: "#f0e68c",
      lavender: "#e6e6fa",
      lavenderblush: "#fff0f5",
      lawngreen: "#7cfc00",
      lemonchiffon: "#fffacd",
      lightblue: "#add8e6",
      lightcoral: "#f08080",
      lightcyan: "#e0ffff",
      lightgoldenrodyellow: "#fafad2",
      lightgray: "#d3d3d3",
      lightgreen: "#90ee90",
      lightgrey: "#d3d3d3",
      lightpink: "#ffb6c1",
      lightsalmon: "#ffa07a",
      lightseagreen: "#20b2aa",
      lightskyblue: "#87cefa",
      lightslategray: "#778899",
      lightslategrey: "#778899",
      lightsteelblue: "#b0c4de",
      lightyellow: "#ffffe0",
      lime: "#00ff00",
      limegreen: "#32cd32",
      linen: "#faf0e6",
      magenta: "#ff00ff",
      maroon: "#800000",
      mediumaquamarine: "#66cdaa",
      mediumblue: "#0000cd",
      mediumorchid: "#ba55d3",
      mediumpurple: "#9370db",
      mediumseagreen: "#3cb371",
      mediumslateblue: "#7b68ee",
      mediumspringgreen: "#00fa9a",
      mediumturquoise: "#48d1cc",
      mediumvioletred: "#c71585",
      midnightblue: "#191970",
      mintcream: "#f5fffa",
      mistyrose: "#ffe4e1",
      moccasin: "#ffe4b5",
      navajowhite: "#ffdead",
      navy: "#000080",
      oldlace: "#fdf5e6",
      olive: "#808000",
      olivedrab: "#6b8e23",
      orange: "#ffa500",
      orangered: "#ff4500",
      orchid: "#da70d6",
      palegoldenrod: "#eee8aa",
      palegreen: "#98fb98",
      paleturquoise: "#afeeee",
      palevioletred: "#db7093",
      papayawhip: "#ffefd5",
      peachpuff: "#ffdab9",
      peru: "#cd853f",
      pink: "#ffc0cb",
      plum: "#dda0dd",
      powderblue: "#b0e0e6",
      purple: "#800080",
      red: "#ff0000",
      rosybrown: "#bc8f8f",
      royalblue: "#4169e1",
      saddlebrown: "#8b4513",
      salmon: "#fa8072",
      sandybrown: "#f4a460",
      seagreen: "#2e8b57",
      seashell: "#fff5ee",
      sienna: "#a0522d",
      silver: "#c0c0c0",
      skyblue: "#87ceeb",
      slateblue: "#6a5acd",
      slategray: "#708090",
      slategrey: "#708090",
      snow: "#fffafa",
      springgreen: "#00ff7f",
      steelblue: "#4682b4",
      tan: "#d2b48c",
      teal: "#008080",
      thistle: "#d8bfd8",
      tomato: "#ff6347",
      turquoise: "#40e0d0",
      violet: "#ee82ee",
      wheat: "#f5deb3",
      white: "#ffffff",
      whitesmoke: "#f5f5f5",
      yellow: "#ffff00",
      yellowgreen: "#9acd32",
    });
    (y.forEach(function (e, t) {
      y.set(e, p(t, u, n("d3-old/core/hsl")._rgb));
    }),
      (s._names = y),
      (s._rgb = u),
      (s._parse = p),
      (s._hsl = _),
      (s._hex = m),
      (s._lab = f),
      (a.exports = s));
  },
  null,
);
