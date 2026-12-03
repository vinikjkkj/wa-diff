__d(
  "WAWebCustomerManagerOffline",
  ["WAWebBrowserInfo", "WAWebNetworkStatus"],
  function (t, n, r, o, a, i, l) {
    var e = (function (e) {
      function t() {
        var t;
        return (
          (t = e.call(this) || this),
          (t.name = "CustomerManagerOfflineError"),
          (t.message =
            "Customer Manager cannot load while the computer is offline"),
          t
        );
      }
      return (babelHelpers.inheritsLoose(t, e), t);
    })(babelHelpers.wrapNativeSuper(Error));
    function s() {
      return (
        !r("WAWebNetworkStatus").online &&
        (r("WAWebBrowserInfo")().name === "Firefox" || !navigator.onLine)
      );
    }
    ((l.CustomerManagerOfflineError = e),
      (l.isCustomerManagerKnownOffline = s));
  },
  98,
);
