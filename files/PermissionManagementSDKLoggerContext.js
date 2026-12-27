__d(
  "PermissionManagementSDKLoggerContext",
  ["react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.useContext,
      d = u.useMemo,
      m = s.createContext({ onLogEvent: function () {} }),
      p = Object.freeze({}),
      _ = s.createContext(p);
    function f(e) {
      var t = e.children,
        n = e.extraLogData,
        r = c(_),
        o = d(
          function () {
            return babelHelpers.extends({}, r, n);
          },
          [r, n],
        );
      return s.jsx(_.Provider, { value: o, children: t });
    }
    ((f.displayName = f.name + " [from " + i.id + "]"),
      (l.PermissionManagementSDKLoggerContext = m),
      (l.PermissionManagementSDKExtraLogDataContext = _),
      (l.PermissionManagementSDKExtraLogDataProvider = f));
  },
  98,
);
