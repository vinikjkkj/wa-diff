__d(
  "WebIconUtils",
  [
    "ExecutionEnvironment",
    "coerceImageishSprited",
    "coerceImageishURL",
    "getImageSourceURLFromImageish",
    "isFalsey",
    "memoizeWithArgsWeak",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = /(?:\([\'\"]?)(.*?)(?:[\'\"]?\))/;
    function u(e) {
      var t,
        n = r("getImageSourceURLFromImageish")(e.src);
      if (n) return n;
      var o = m(e);
      return (o == null ? void 0 : o.url) != null
        ? (t = s.exec(o.url)) == null
          ? void 0
          : t[1]
        : null;
    }
    function c(e) {
      if (typeof e.src == "string" || r("coerceImageishURL")(e.src))
        return { width: e.size, height: e.size };
      var t = m(e);
      if (!t) return null;
      var n = p(t.size),
        o = n[0],
        a = n[1];
      return o != null && a != null ? { width: o, height: a } : null;
    }
    function d(e) {
      if (r("coerceImageishURL")(e.src)) return { x: 0, y: 0 };
      var t = m(e);
      if (!t) return null;
      var n = p(t == null ? void 0 : t.position),
        o = n[0],
        a = n[1];
      return o != null && a != null ? { x: o, y: a } : null;
    }
    var m = r("memoizeWithArgsWeak")(function (t) {
      var n = r("coerceImageishSprited")(t.src);
      if (n == null) return null;
      if (n.type === "cssless")
        return {
          position: n.style.backgroundPosition,
          size: n.style.backgroundSize,
          url: n.style.backgroundImage,
        };
      if ((e || (e = r("ExecutionEnvironment"))).canUseDOM) {
        var o = document.body;
        if (o == null) return null;
        var a = document.createElement("div");
        ((a.className = n.className),
          (a.style.display = "none"),
          o.appendChild(a));
        var i = getComputedStyle(a),
          l = {
            position: i.backgroundPosition,
            size: i.backgroundSize,
            url: i.backgroundImage,
          };
        return (o.removeChild(a), l);
      }
      return null;
    }, "WebIconGetSpriteStyle");
    function p(e) {
      if (r("isFalsey")(e) || e.includes("auto")) return [void 0, void 0];
      var t = e.split(" "),
        n = t[0],
        o = t[1];
      return [parseFloat(n), parseFloat(o)];
    }
    ((l.getSrcFromIcon = u),
      (l.getSizeFromIcon = c),
      (l.getPositionFromIcon = d));
  },
  98,
);
