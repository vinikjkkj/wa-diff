__d(
  "WAWebHatchAgentDocumentText",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "<!--",
      l = "-->",
      s = "**About this file.**",
      u = /^>[ \t]?/,
      c = /^(?:[ \t]*\n)+/,
      d = /\*\*([^*]+)\*\*|\[([^\]]+)\]\([^)\s]*\)/g;
    function m(t) {
      for (var n = [], r = 0, o = t.indexOf(e); o !== -1; ) {
        n.push(t.slice(r, o).trimEnd());
        var a = t.indexOf(l, o + e.length);
        if (a === -1) return n.join("");
        ((r = a + l.length), (o = t.indexOf(e, r)));
      }
      return (n.push(t.slice(r)), n.join(""));
    }
    function p(e) {
      for (var t = e.split("\n"), n = 0; n < t.length && u.test(t[n]); ) n++;
      var r = t
        .slice(0, n)
        .map(function (e) {
          return e.replace(u, "").trim();
        })
        .filter(function (e) {
          return e !== "";
        })
        .join(" ");
      return r.startsWith(s)
        ? {
            body: t.slice(n).join("\n").replace(c, ""),
            note: { lead: s.slice(2, -2), text: r.slice(s.length).trim() },
          }
        : { body: e, note: null };
    }
    function _(e) {
      var t = [],
        n = 0;
      for (var r of e.matchAll(d)) {
        var o,
          a = (o = r.index) != null ? o : n;
        (f(t, e.slice(n, a)),
          t.push(
            r[1] != null
              ? { text: r[1], type: "bold" }
              : { text: r[2], type: "link" },
          ),
          (n = a + r[0].length));
      }
      return (f(t, e.slice(n)), t);
    }
    function f(e, t) {
      t !== "" && e.push({ text: t, type: "text" });
    }
    ((i.hideHatchAgentDocumentComments = m),
      (i.splitHatchAgentDocumentNote = p),
      (i.parseHatchAgentDocumentNote = _));
  },
  66,
);
