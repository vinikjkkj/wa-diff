__d(
  "WDSDialogDismissRegistry",
  ["react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.useContext,
      d = u.useEffect;
    function m() {
      var e = null,
        t = null;
      function n() {
        ((e = null), (t = null));
      }
      return {
        registerDialogDismissHandler: function (n) {
          return (
            (e = n),
            function () {
              e === n && (e = null);
            }
          );
        },
        registerDialogDismissBlocker: function (n) {
          return (
            (t = n),
            function () {
              t === n && (t = null);
            }
          );
        },
        isDialogDismissBlocked: function () {
          return (t == null ? void 0 : t()) === !0;
        },
        clearDialogDismissHandler: n,
        takeDialogDismissHandler: function () {
          var t = e;
          return (n(), t);
        },
      };
    }
    var p = m(),
      _ = s.createContext(p);
    function f(e) {
      var t = c(_);
      d(
        function () {
          return t.registerDialogDismissBlocker(e);
        },
        void 0,
      );
    }
    function g(e, t) {
      var n = c(_);
      d(
        function () {
          if (e) return n.registerDialogDismissHandler(t);
        },
        [t, e, n],
      );
    }
    var h = p.clearDialogDismissHandler,
      y = p.isDialogDismissBlocked,
      C = p.registerDialogDismissBlocker,
      b = p.registerDialogDismissHandler,
      v = p.takeDialogDismissHandler;
    ((l.createWDSDialogDismissRegistry = m),
      (l.defaultWDSDialogDismissRegistry = p),
      (l.WDSDialogDismissRegistryContext = _),
      (l.useWDSDialogDismissBlocker = f),
      (l.useWDSDialogDismissHandler = g),
      (l.clearDialogDismissHandler = h),
      (l.isDialogDismissBlocked = y),
      (l.registerDialogDismissBlocker = C),
      (l.registerDialogDismissHandler = b),
      (l.takeDialogDismissHandler = v));
  },
  98,
);
