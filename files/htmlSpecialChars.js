__d(
  "htmlSpecialChars",
  [],
  function (t, n, r, o, a, i) {
    var e = /&/g,
      l = /</g,
      s = />/g,
      u = /\"/g,
      c = /\'/g;
    function d(t) {
      return typeof t == "undefined" || t === null || !t.toString
        ? ""
        : t === !1
          ? "0"
          : t === !0
            ? "1"
            : t
                .toString()
                .replace(e, "&amp;")
                .replace(u, "&quot;")
                .replace(c, "&#039;")
                .replace(l, "&lt;")
                .replace(s, "&gt;");
    }
    i.default = d;
  },
  66,
);
