__d(
  "MarketingMessagesUnknownAgePlacementMutator",
  [
    "AdsCampaignPlacementAddDataActionFlux",
    "AdsUEditorCampaignPlacementRemoveActionFlux",
    "AdsUEditorCampaignPlacementSetActionFlux",
    "WAMOStatusAdsManagerUtils",
    "setUserAgeUnknownMutator",
    "shouldDefaultMMOnlyUnknownAgeToOn",
    "showMarketingMessagesUnknownAgeModal",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          var e = n.action;
          if (
            !o(
              "WAMOStatusAdsManagerUtils",
            ).isAdAccountEligibleForWAMMUnknownAge()
          )
            return t;
          var a = e.type,
            i =
              e.type === o("AdsCampaignPlacementAddDataActionFlux").actionType
                ? e.ids
                : e.campaignIDs;
          if (!Array.isArray(i)) return t;
          var l =
              a ===
                o("AdsUEditorCampaignPlacementRemoveActionFlux").actionType ||
              a === o("AdsUEditorCampaignPlacementSetActionFlux").actionType,
            s =
              a === o("AdsCampaignPlacementAddDataActionFlux").actionType ||
              a === o("AdsUEditorCampaignPlacementSetActionFlux").actionType;
          if (!l && !s) return t;
          var u = 0,
            c = t.map(function (t, n) {
              if (!i.includes(n)) return t;
              var a = t.getValueEnforcing();
              return l &&
                r("shouldDefaultMMOnlyUnknownAgeToOn")(
                  a,
                  e.eligibilityInformation,
                )
                ? (u++,
                  t.map(function (e) {
                    return r("setUserAgeUnknownMutator")(e, !0);
                  }))
                : s &&
                    !o(
                      "WAMOStatusAdsManagerUtils",
                    ).isWAMMUnknownAgeEligibleForCampaign(a) &&
                    !o(
                      "WAMOStatusAdsManagerUtils",
                    ).isWAMOStatusSelectedFromCampaign(a) &&
                    a.targeting.user_age_unknown != null
                  ? t.map(function (e) {
                      return r("setUserAgeUnknownMutator")(e, null);
                    })
                  : t;
            });
          return (
            r("showMarketingMessagesUnknownAgeModal")(u, e.eventSource),
            c
          );
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
