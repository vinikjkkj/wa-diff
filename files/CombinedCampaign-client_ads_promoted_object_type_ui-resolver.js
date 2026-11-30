__d(
  "CombinedCampaign-client_ads_promoted_object_type_ui-resolver",
  ["AdsDML", "AdsDMLUtils", "AdsPromotedObjectTypeUIProvider"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = o("AdsDMLUtils").storeToQuery({
      dataGetter: function (t, n) {
        return n.getState().get(t);
      },
      store: r("AdsPromotedObjectTypeUIProvider").toFluxStore(),
    });
    function s(t) {
      return o("AdsDML").subscribeQueryLive(e, t.campaign.id);
    }
    l.client_ads_promoted_object_type_ui = s;
  },
  98,
);
