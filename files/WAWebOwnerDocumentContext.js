__d(
  "WAWebOwnerDocumentContext",
  ["react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = s.createContext,
      c = s.useContext,
      d = u(document);
    function m() {
      return c(d);
    }
    function p() {
      return m() === document;
    }
    ((l.WAWebOwnerDocumentContext = d),
      (l.useOwnerDocument = m),
      (l.useIsInMainWindowDocument = p));
  },
  98,
);
