__d(
  "MAIBAGeoModelTextDisplayContext",
  ["react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.createContext,
      d = u.useContext,
      m = u.useLayoutEffect,
      p = c(null),
      _ = c(null);
    function f(e) {
      var t = e.children,
        n = e.preambleConfirmed,
        r = e.preambleResponseKey,
        o = e.text,
        a = d(p),
        i = d(_);
      return (
        m(
          function () {
            o.trim().length !== 0 &&
              (n == null
                ? a == null || a()
                : r != null && (i == null || i.onTextDisplayed(n, r, o)));
          },
          [a, n, i, r, o],
        ),
        t
      );
    }
    ((f.displayName = f.name + " [from " + i.id + "]"),
      (l.MAIBAGeoModelTextDisplayContext = p),
      (l.MAIBAGeoPreambleTextDisplayContext = _),
      (l.MAIBAGeoModelTextContent = f));
  },
  98,
);
