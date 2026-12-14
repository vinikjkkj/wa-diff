__d(
  "WAWebHatchCaptionText",
  ["WAWebURLUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = /((?:\\[\\[\]])+)|\[((?:\\[^]|[^\\[\]])+)\]\(([^)]+)\)/g,
      s = /\\([\\[\]])/g,
      u =
        /[\0- \(\x7F-\xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]/;
    function c(e) {
      var t = [],
        n = "",
        r = 0;
      for (var o of d(e)) {
        var a = o.index,
          i = o.label,
          l = o.length,
          s = o.url;
        ((n += m(e.slice(r, a))), (r = a + l));
        var u = m(i);
        if (!p(u, s)) {
          n += u;
          continue;
        }
        (f(t, n), (n = ""), t.push({ type: "link", text: u, url: s }));
      }
      return (f(t, n + m(e.slice(r))), t);
    }
    function d(t) {
      var n = t.slice(0, t.lastIndexOf(")") + 1),
        r = [];
      for (var o of n.matchAll(e)) {
        var a = o[0],
          i = o[1],
          l = o[2],
          s = o[3];
        i == null &&
          r.push({ index: o.index, label: l, length: a.length, url: s });
      }
      return r;
    }
    function m(e) {
      return e.includes("\\") ? e.replace(s, "$1") : e;
    }
    function p(e, t) {
      return (
        e.trim() !== "" &&
        r("WAWebURLUtils").isHttps(t) === !0 &&
        !u.test(t) &&
        _(t)
      );
    }
    function _(e) {
      try {
        return new URL(e).hostname !== "";
      } catch (e) {
        return !1;
      }
    }
    function f(e, t) {
      t !== "" && e.push({ type: "text", text: t });
    }
    l.hatchCaptionSegments = c;
  },
  98,
);
