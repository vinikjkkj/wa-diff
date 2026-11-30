__d(
  "AdsPromotedObjectTypeUIReducerUtils",
  [
    "AdsDataAtom",
    "AdsPromotedObjectTypes",
    "AdsUEditorCampaignWAMOStatusFromUpstreamChangeAction",
    "AdsUEditorHostIDs",
    "AdsUEditorUtils",
    "WAMOStatusAdsManagerUtils",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e) {
      return o("WAMOStatusAdsManagerUtils").isAdAccountEligibleForUnknownAge()
        ? r("justknobx")._("6384")
          ? !0
          : e === r("AdsPromotedObjectTypes").WHATSAPP ||
            (e === r("AdsPromotedObjectTypes").ON_AD &&
              o(
                "WAMOStatusAdsManagerUtils",
              ).isAdAccountEligibleForLeadGenExpansion())
        : !1;
    }
    function u(t, n, a, l) {
      if (
        !o("AdsUEditorUtils").shouldHostHandleAction(
          { hostID: n },
          r("AdsUEditorHostIDs").EDITING,
        )
      )
        return t;
      var u = a.filter(function (e) {
        return t.get(e) !== l;
      });
      return (
        u.length > 0 &&
          s(l) &&
          (e || (e = r("AdsDataAtom"))).addPostDispatchCallback(function () {
            r("AdsUEditorCampaignWAMOStatusFromUpstreamChangeAction").dispatch(
              { campaignIDs: u, hostID: r("AdsUEditorHostIDs").EDITING },
              {
                line: "71",
                module: "AdsPromotedObjectTypeUIReducerUtils.js",
                moduleID: i.id,
              },
            );
          }),
        t.withMutations(function (e) {
          for (var t of a) e.set(t, l);
          return e;
        })
      );
    }
    l.setPromotedObjectTypeForCampaignIDs = u;
  },
  98,
);
