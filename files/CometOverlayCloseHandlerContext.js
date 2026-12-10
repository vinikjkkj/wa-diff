__d(
  "CometOverlayCloseHandlerContext",
  ["react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.useContext,
      d = u.useEffect,
      m = s.createContext(null);
    function p(e) {
      var t = c(m);
      d(
        function () {
          if (!(t == null || e == null)) {
            var n = t(e);
            return n;
          }
        },
        [t, e],
      );
    }
    ((l.CometOverlayCloseHandlerContext = m),
      (l.useCometOverlayCloseHandler = p));
  },
  98,
);
