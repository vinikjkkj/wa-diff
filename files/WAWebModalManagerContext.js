__d(
  "WAWebModalManagerContext",
  ["WAWebModalManager", "react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = s.createContext,
      c = s.useContext,
      d = u(o("WAWebModalManager").ModalManager);
    function m() {
      return c(d);
    }
    ((l.WAWebModalManagerContext = d), (l.useModalManager = m));
  },
  98,
);
