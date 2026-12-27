__d(
  "compareRouteExpressions",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t) {
      for (
        var n = l(e), r = l(t), o = 0;
        o < Math.min(n.length, r.length);
        o++
      ) {
        var a = n[o],
          i = r[o],
          u = s(a) - s(i);
        if (u) return u;
        var c = a.toLowerCase(),
          d = i.toLowerCase();
        if (c !== d) return c < d ? -1 : 1;
        if (a !== i) return a < i ? -1 : 1;
      }
      return n.length - r.length;
    }
    function l(e) {
      for (var t = [], n = 0, r = 0, o = 0; n < e.length; n++)
        switch (e.charAt(n)) {
          case "/":
            o ||
              (n - r > 0 && t.push(e.slice(r, n)),
              e.charAt(n + 1) === "?" && n++,
              (r = n + 1));
            break;
          case "(":
            o++ || (n - r > 0 && t.push(e.slice(r, n)), (r = n));
            break;
          case ")":
            --o ||
              (e.charAt(n + 1) === "?" && n++,
              t.push(e.slice(r, n + 1)),
              (r = n + 1));
            break;
        }
      return t;
    }
    function s(e) {
      if (e === "<<vanity>>") return 3;
      var t = e.replace(/\\\./, "x");
      return /[.+*?\[\](){}=!|:]/.test(t)
        ? t.indexOf("\\d") !== -1
          ? 1
          : 2
        : 0;
    }
    i.default = e;
  },
  66,
);
