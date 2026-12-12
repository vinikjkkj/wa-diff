__d(
  "adsEditCampaignToolbarButtonShouldDisableSelector",
  [
    "AdsUEditorEditingIsPublishingSelectors",
    "adsCreateSelector",
    "adsUEditorSelectedCampaignIDsSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          o("AdsUEditorEditingIsPublishingSelectors").campaign,
          r("adsUEditorSelectedCampaignIDsSelector"),
        ],
        function (t, n) {
          return t || n.length === 0;
        },
        { name: i.id + ".adsEditCampaignToolbarButtonShouldDisableSelector" },
      ),
      s = e;
    l.default = s;
  },
  98,
);
