__d(
  "openMAIBAFABLandingPage",
  [
    "ExecutionEnvironment",
    "FBLogger",
    "JSResource",
    "getErrorSafe",
    "getMAIBAPageAdAccountID",
    "goURI",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("JSResource")("MAIBAActionabilityManager").__setRef(
        "openMAIBAFABLandingPage",
      ),
      u = /^maiba_chat(\[[^\]]*\])*>open$/;
    function c(e, t) {
      if (!t.pathname.startsWith("/adsmanager")) return null;
      var n;
      try {
        n = new URL(e, t);
      } catch (e) {
        return null;
      }
      if (n.origin !== t.origin || !n.pathname.startsWith("/adsmanager"))
        return null;
      var o = r("getMAIBAPageAdAccountID")();
      if (o == null || n.searchParams.get("act") !== o) return null;
      var a = n.searchParams.get("maiba_actions");
      return a == null || a === ""
        ? null
        : a.split(",").every(function (e) {
              return u.test(e);
            })
          ? a
          : null;
    }
    function d() {
      return (e || (e = r("ExecutionEnvironment"))).canUseDOM
        ? new URL(window.location.href)
        : null;
    }
    function m(e) {
      var t = d(),
        n = t == null ? null : c(e, t);
      if (n == null) {
        r("goURI")(e);
        return;
      }
      s.load()
        .then(function (t) {
          t.runURLBorneActions(n) || r("goURI")(e);
        })
        .catch(function (t) {
          (r("FBLogger")("maiba_actionability")
            .catching(r("getErrorSafe")(t))
            .warn("Failed to open a FAB notification deeplink in place"),
            r("goURI")(e));
        });
    }
    l.default = m;
  },
  98,
);
