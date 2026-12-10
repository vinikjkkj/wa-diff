__d(
  "WAWebHatchAgentDocumentText",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "<!--",
      l = "-->",
      s = "**About this file.**",
      u = /^>[ \t]?/,
      c = /^(?:[ \t]*\n)+/;
    function d(t) {
      for (var n = [], r = 0, o = t.indexOf(e); o !== -1; ) {
        n.push(t.slice(r, o).trimEnd());
        var a = t.indexOf(l, o + e.length);
        if (a === -1) return n.join("");
        ((r = a + l.length), (o = t.indexOf(e, r)));
      }
      return (n.push(t.slice(r)), n.join(""));
    }
    function m(e) {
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
    ((i.hideHatchAgentDocumentComments = d),
      (i.splitHatchAgentDocumentNote = m));
  },
  66,
);
