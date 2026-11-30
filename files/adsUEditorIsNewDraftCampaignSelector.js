__d(
  "adsUEditorIsNewDraftCampaignSelector",
  [
    "AdsCampaignDraftFragmentStore",
    "AdsUEditorSelectors",
    "adsCreateSelector",
    "adsGetUniformValueSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          r("adsGetUniformValueSelector")(
            o("AdsUEditorSelectors").campaign.bulkByAccessorToJS(function (e) {
              return e.id;
            }),
            "",
          ),
          r("AdsCampaignDraftFragmentStore").getIsNewSelector,
        ],
        function (t, n) {
          return n(t) === !0;
        },
        { name: i.id + ".adsUEditorIsNewDraftCampaignSelector" },
      ),
      s = e;
    l.default = s;
  },
  98,
);
