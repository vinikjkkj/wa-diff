__d(
  "bulkEditSelectedStrongIDsThunkSelector",
  [
    "AdsAdObjectIDUtils",
    "AdsBulkEditCampaignStructureProvider",
    "adsCreateSelector",
    "adsCreateThunkSelector",
    "bulkEditSelectedIDsThunkSelector",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          r("bulkEditSelectedIDsThunkSelector"),
          r("AdsBulkEditCampaignStructureProvider").toFluxSelector(),
        ],
        function (t, n) {
          var e = n.selectedTab;
          return r("immutable").List(
            o("AdsAdObjectIDUtils").fromFBIDsAndAdObjectLevel(t().toArray(), e),
          );
        },
        { name: i.id + ".getBulkEditSelectedStrongIDsSelector" },
      ),
      s = r("adsCreateThunkSelector")(e);
    l.default = s;
  },
  98,
);
