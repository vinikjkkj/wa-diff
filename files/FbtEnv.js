__d(
  "FbtEnv",
  [
    "FbtErrorListenerWWW",
    "FbtHooksImpl",
    "IntlViewerContext",
    "cr:7730",
    "getFbsResult",
    "getTranslatedInput",
    "promiseDone",
    "requireDeferred",
    "translationOverrideListener",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")("FbtLogging").__setRef("FbtEnv"),
      s = !1;
    function u() {
      s ||
        ((s = !0),
        n("FbtHooksImpl").register({
          errorListener: function (t) {
            return new (r("FbtErrorListenerWWW"))(t);
          },
          getFbsResult: r("getFbsResult"),
          getFbtResult: n("cr:7730"),
          getTranslatedInput: r("getTranslatedInput"),
          onTranslationOverride: r("translationOverrideListener"),
          getViewerContext: function () {
            return r("IntlViewerContext");
          },
          logImpression: function (n) {
            return r("promiseDone")(
              e.load().then(function (e) {
                e.logImpression == null || e.logImpression(n);
              }),
            );
          },
        }));
    }
    l.setupOnce = u;
  },
  98,
);
