__d(
  "adsSignalsOptimizableAdAccountWebAppMCMEConversionsSelector",
  [
    "AdsAccountStore",
    "LoadObject",
    "SignalsAdAccountWebAppMCMEConversionsDataProvider",
    "adsCreateSelector",
    "adsCreateStoreSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e == null || typeof e != "object" || !("includeArchived" in e)
        ? !1
        : e.includeArchived === !0;
    }
    var s = r("adsCreateStoreSelector")([], e, {
        name: i.id + ".includeArchivedSelector",
      }),
      u = r(
        "SignalsAdAccountWebAppMCMEConversionsDataProvider",
      ).toFluxSelector(),
      c = r("adsCreateSelector")(
        [u, r("AdsAccountStore").getSelectedAccountID, s],
        function (t, n, o) {
          return n == null
            ? r("LoadObject").withValue([], { creatorModuleID: i.id })
            : t.get({ adAccountID: n, includeArchived: o });
        },
        {
          name:
            i.id +
            ".adsSignalsOptimizableAdAccountWebAppMCMEConversionsSelector",
        },
      ),
      d = c;
    l.default = d;
  },
  98,
);
