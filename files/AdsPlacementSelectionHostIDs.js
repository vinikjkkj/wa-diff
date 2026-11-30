__d(
  "AdsPlacementSelectionHostIDs",
  ["$InternalEnum"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("$InternalEnum").Mirrored([
      "ADS_UEDITOR_CAMPAIGN_PLACEMENT_SECTION_CONTAINER",
      "CAMPAIGN_PLANNER",
      "EDITING_CREATIVE_MULTI_MEDIA_CONTAINER",
      "EDITING_PARTNERSHIP_AD_PLACEMENTS",
      "MESSAGE_MARKETING",
      "RESERVATION",
    ]);
    function l(t) {
      return (
        t === e.EDITING_CREATIVE_MULTI_MEDIA_CONTAINER ||
        t === e.EDITING_PARTNERSHIP_AD_PLACEMENTS
      );
    }
    ((i.AdsPlacementSelectionHostIDs = e),
      (i.isMultiMediaContainerSelectionHost = l));
  },
  66,
);
