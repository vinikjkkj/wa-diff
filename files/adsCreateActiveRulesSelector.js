__d(
  "adsCreateActiveRulesSelector",
  [
    "AdsAccountStore",
    "AdsRuleActiveRulesProvider",
    "AdsRuleProvider",
    "LoadObject",
    "adsCreateSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return r("adsCreateSelector")(
        [
          r("AdsAccountStore").getSelectedAccountID,
          r("AdsRuleActiveRulesProvider").toFluxSelector(),
          r("AdsRuleProvider").toFluxSelector(),
          e,
        ],
        function (t, n, o, a) {
          if (t == null || a.length === 0)
            return r("LoadObject").empty({ creatorModuleID: i.id });
          var e = { accountID: t, objectIDs: a },
            l = n.get(e);
          if (l.hasError()) {
            var s = l.getErrorEnforcing();
            return r("LoadObject").withError(s, { creatorModuleID: i.id });
          }
          if (l.isLoadingOrEmpty())
            return r("LoadObject").loading(
              r("LoadObject").forwardMetadata(l, i.id),
            );
          var u = l.getValueEnforcing().data,
            c = u
              .map(function (e) {
                return o.get(e);
              })
              .filter(function (e) {
                return e.hasValueWithoutError();
              })
              .map(function (e) {
                return e.getValueEnforcing();
              });
          return c.length === 0
            ? r("LoadObject").empty({ creatorModuleID: i.id })
            : r("LoadObject").withValue(c, { creatorModuleID: i.id });
        },
        { name: i.id },
      );
    }
    l.default = e;
  },
  98,
);
