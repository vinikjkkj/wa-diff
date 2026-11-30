__d(
  "isMAIBAMBSShellRoute",
  ["ALToolTab"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e;
      if (t == null) {
        var n = o("ALToolTab").getCurrentToolTab(),
          r = n.page_uri;
        if (r === "") return !1;
        try {
          t = new URL(r);
        } catch (e) {
          return !1;
        }
      }
      return (
        t.hostname.startsWith("business.") &&
        (t.pathname === "/latest" || t.pathname.startsWith("/latest/"))
      );
    }
    l.default = e;
  },
  98,
);
