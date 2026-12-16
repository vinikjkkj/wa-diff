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
        t = null,
        n = new Set();
      function r() {
        ((e = null), (t = null), n.clear());
      }
      return {
        registerDialogDismissHandler: function (n) {
          return (
            (t = n),
            function () {
              t === n && (t = null);
            }
          );
        },
        registerDialogDismissFallback: function (n) {
          return (
            (e = n),
            function () {
              e === n && (e = null);
            }
          );
        },
        registerDialogDismissBlocker: function (t, r) {
          var e = { isBlocked: t, onBlockedDismiss: r };
          return (
            n.add(e),
            function () {
              n.delete(e);
            }
          );
        },
        isDialogDismissBlocked: function () {
          return Array.from(n).some(function (e) {
            return e.isBlocked();
          });
        },
        runBlockedDismiss: function () {
          var e = Array.from(n).find(function (e) {
            var t = e.isBlocked,
              n = e.onBlockedDismiss;
            return n != null && t();
          });
          return (
            e == null || e.onBlockedDismiss == null || e.onBlockedDismiss(),
            e != null
          );
        },
        clearDialogDismissHandler: r,
        takeDialogDismissHandler: function () {
          var n = t != null ? t : e;
          return (r(), n);
        },
      };
    }
    var p = m(),
      _ = s.createContext(p);
    function f(e, t) {
      var n = c(_),
        r = t == null ? void 0 : t.onBlockedDismiss;
      d(
        function () {
          return n.registerDialogDismissBlocker(e, r);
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
