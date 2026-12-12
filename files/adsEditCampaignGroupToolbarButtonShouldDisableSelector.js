__d(
  "adsEditCampaignGroupToolbarButtonShouldDisableSelector",
  [
    "AdsUEditorEditingIsPublishingSelectors",
    "adsCreateSelector",
    "adsUEditorSelectedCampaignGroupIDsSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          o("AdsUEditorEditingIsPublishingSelectors").campaignGroup,
          o("adsUEditorSelectedCampaignGroupIDsSelector")
            .adsUEditorSelectedCampaignGroupStrongIDsSelector,
        ],
        function (t, n) {
          return t || n.length === 0;
        },
        {
          name:
            i.id + ".adsEditCampaignGroupToolbarButtonShouldDisableSelector",
        },
      ),
      s = e;
    l.default = s;
  },
  98,
);
