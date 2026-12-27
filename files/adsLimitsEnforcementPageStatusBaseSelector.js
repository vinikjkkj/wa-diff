__d(
  "adsLimitsEnforcementPageStatusBaseSelector",
  [
    "AdLimitsEnforcementProvider",
    "AdLimitsPageIDAdAccountIDPair",
    "AdLimitsStatusUtils",
    "AdsAccountStore",
    "LoadObject",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          r("AdsAccountStore").getSelectedAccount,
          r("adsCreateStoreSelector")(
            [],
            function (t) {
              return t;
            },
            { name: i.id },
          ),
          r("AdLimitsEnforcementProvider").toFluxSelector(),
        ],
        function (t, n, a) {
          if (n == null)
            return r("LoadObject").withError(r("err")("empty page ID"), {
              creatorModuleID: i.id,
            });
          if (t.isLoadingOrEmpty())
            return r("LoadObject").loading(
              r("LoadObject").forwardMetadata(t, i.id),
            );
          var e = t.getValueEnforcing(),
            l = new (r("AdLimitsPageIDAdAccountIDPair"))(n, e.account_id);
          return o("AdLimitsStatusUtils").setPluginInEnforcementDataLoadObject(
            a.get(l),
          );
        },
        { name: i.id + ".adsLimitsEnforcementPageStatusBaseSelector" },
      ),
      s = e;
    l.default = s;
  },
  98,
);
