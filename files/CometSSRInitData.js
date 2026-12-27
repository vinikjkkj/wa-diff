__d(
  "CometSSRInitData",
  ["ExecutionEnvironment", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("requireDeferred")("CometSSRClientInjector").__setRef(
        "CometSSRInitData",
      ),
      u = r("requireDeferred")("CometSSRMergedContentInjector").__setRef(
        "CometSSRInitData",
      );
    function c() {
      var e, t, n, r;
      return (e =
        (t = (n = s.getModuleIfRequired()) == null ? void 0 : n.getSSRData()) !=
        null
          ? t
          : (r = u.getModuleIfRequired()) == null
            ? void 0
            : r.getSSRData()) != null
        ? e
        : null;
    }
    function d() {
      var t;
      return (e || (e = r("ExecutionEnvironment"))).canUseDOM
        ? ((t = c()) == null ? void 0 : t.enabled) === !0
        : !0;
    }
    ((l.getSSRInitData = c), (l.isDocumentServerRendered = d));
  },
  98,
);
