__d(
  "getNodeForCharacterOffset",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 3;
    function l(e) {
      for (var t = e; t && t.firstChild; ) t = t.firstChild;
      return t;
    }
    function s(e) {
      for (var t = e; t; ) {
        if (t.nextSibling) return t.nextSibling;
        t = t.parentNode;
      }
    }
    function u(t, n) {
      for (var r = l(t), o = 0, a = 0; r; ) {
        if (r.nodeType === e) {
          if (((a = o + r.textContent.length), o <= n && a >= n))
            return { node: r, offset: n - o };
          o = a;
        }
        r = l(s(r));
      }
    }
    i.default = u;
  },
  66,
);
