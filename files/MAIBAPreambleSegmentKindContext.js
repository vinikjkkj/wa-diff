__d(
  "MAIBAPreambleSegmentKindContext",
  ["react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e.useMemo,
      c = s.createContext(null);
    function d(e) {
      var t = e.children,
        n = e.confirmed,
        r = e.segmentID,
        o = u(
          function () {
            return r == null ? null : { confirmed: n, segmentID: r };
          },
          [n, r],
        );
      return s.jsx(c.Provider, { value: o, children: t });
    }
    ((d.displayName = d.name + " [from " + i.id + "]"),
      (l.MAIBAPreambleSegmentKindContext = c),
      (l.MAIBAPreambleSegmentProvider = d));
  },
  98,
);
