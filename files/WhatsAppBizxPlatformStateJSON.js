__d(
  "WhatsAppBizxPlatformStateJSON",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      var t,
        n = new Set();
      return (t = JSON.stringify(
        e,
        function (e, t) {
          if (typeof t == "object" && t != null) {
            if (n.has(t)) return "[Circular]";
            n.add(t);
          }
          return t;
        },
        2,
      )) != null
        ? t
        : "";
    }
    i.formatStateJSON = e;
  },
  66,
);
