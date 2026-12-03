__d(
  "WAWebShouldRefreshHatchLinkedStatus",
  ["WAWebBotUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.category,
        n = e.wid;
      return (
        t === "link" ||
        ((t == null || t === "") &&
          n != null &&
          o("WAWebBotUtils").isHatchBot(n))
      );
    }
    l.shouldRefreshHatchLinkedStatus = e;
  },
  98,
);
