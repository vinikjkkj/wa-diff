__d(
  "AdsCFLogger",
  [
    "AdsAccountStore",
    "AdsCFConstants",
    "AdsDraftSelectionStore",
    "PEAppLogger",
    "Run",
    "URIInitDataUtil",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "no_db_op";
    function s() {
      return {
        environment:
          o("URIInitDataUtil").getEnvironment() ||
          o("AdsCFConstants").Environments.DEFAULT,
      };
    }
    var u = s(),
      c = {},
      d = {
        resetDefaultData: function () {},
        startSession: function () {
          return 1;
        },
        logOnce: function (t, n) {
          c[t] !== !0 && (d.log(t, n), (c[t] = !0));
        },
        resetLogOnceForEvent: function (t) {
          delete c[t];
        },
        resetLogOnceForAllEvents: function () {
          c = {};
        },
        log: function (n, o) {
          var t,
            a = r("AdsAccountStore").getSelectedAccountID(),
            i = null;
          r("isTruthy")(a) &&
            (i = r("AdsDraftSelectionStore").getCached(a).getValue());
          var l = babelHelpers.extends({}, o, ((t = {}), (t.draft_id = i), t));
          r("PEAppLogger").logForAnalytics(
            e,
            n,
            babelHelpers.extends({}, l, { event_source: "AdsCFLogger" }),
          );
        },
      };
    o("Run").onAfterUnload(d.resetDefaultData.bind(d));
    var m = d;
    l.default = m;
  },
  98,
);
