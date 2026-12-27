__d(
  "BizMsgPlatformSharedStateContextProvider",
  ["BizMsgPlatformSharedStateContext", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.useMemo,
      d = u.useReducer,
      m = d;
    function p(e) {
      var t = e.children,
        n = e.init,
        o = e.reducer,
        a = e.state,
        i = m(o, a, n),
        l = i[0],
        u = i[1],
        d = r("BizMsgPlatformSharedStateContext")(),
        p = c(
          function () {
            return { dispatch: u, state: l };
          },
          [l, u],
        );
      return s.jsx(d.Provider, { value: p, children: t });
    }
    ((p.displayName = p.name + " [from " + i.id + "]"), (l.default = p));
  },
  98,
);
