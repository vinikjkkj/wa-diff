__d(
  "getMAIBANotificationSnippetFromResponse",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new Set([
      "MAIBAContentComponentSuggestedPrompts",
      "MAIBAContentComponentToolCall",
    ]);
    function l(t) {
      var n,
        r,
        o = (n = t == null ? void 0 : t.text) != null ? n : "",
        a = ((r = t == null ? void 0 : t.inlineBlocks) != null ? r : [])
          .filter(function (t) {
            return (
              t.blockType != null &&
              e.has(t.blockType) &&
              t.offset != null &&
              t.length != null
            );
          })
          .sort(function (e, t) {
            var n, r;
            return (
              ((n = e.offset) != null ? n : 0) -
              ((r = t.offset) != null ? r : 0)
            );
          });
      if (a.length === 0) return o;
      var i = "",
        l = 0;
      for (var s of a) {
        var u,
          c,
          d = (u = s.offset) != null ? u : 0;
        (d > l && (i += o.slice(l, d)),
          (l = Math.max(l, d + ((c = s.length) != null ? c : 0))));
      }
      return i + o.slice(l);
    }
    function s(t, n) {
      if (Array.isArray(t)) {
        for (var r of t) s(r, n);
        return;
      }
      if (
        !(t == null || typeof t != "object") &&
        !(typeof t.type == "string" && e.has(t.type))
      ) {
        var o = t.$t;
        if (typeof o == "number" && Number.isInteger(o)) {
          n.push(o);
          return;
        }
        for (var a of Object.keys(t)) s(t[a], n);
      }
    }
    function u(e, t) {
      if (e == null || e === "") return null;
      var n;
      try {
        n = JSON.parse(e);
      } catch (e) {
        return null;
      }
      if (n == null || typeof n != "object") return null;
      var r = n.layout;
      if (r == null || typeof r != "object") return null;
      var o = r.sections;
      if (!Array.isArray(o)) return null;
      var a = [];
      for (var i of o)
        if (!(i == null || typeof i != "object")) {
          var u = i.blocks;
          Array.isArray(u) && s(u, a);
        }
      var c = [];
      for (var d of a) {
        var m = l(t[d]).trim();
        m !== "" && c.push(m);
      }
      return c.length > 0 ? c.join(" ") : null;
    }
    i.default = u;
  },
  66,
);
