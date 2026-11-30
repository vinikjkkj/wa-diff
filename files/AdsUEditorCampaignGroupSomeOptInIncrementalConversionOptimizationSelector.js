__d(
  "AdsUEditorCampaignGroupSomeOptInIncrementalConversionOptimizationSelector",
  [
    "AdsEmptyValue",
    "AdsUEditorDynamicAdObjectsSelectors",
    "AdsUEditorSelectors",
    "adsCreateSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          o("AdsUEditorSelectors").campaignGroup.bulkByAccessorToJS(
            function (e) {
              return e.incremental_conversion_optimization_config;
            },
          ),
          o("AdsUEditorDynamicAdObjectsSelectors").campaignGroup.bulkField(
            "incremental_conversion_optimization_config",
          ),
        ],
        function (t, n) {
          var e = n.hasValueWithoutError() ? n.getValue() : null;
          return (
            !(t instanceof r("AdsEmptyValue")) ||
            (e != null && !(e instanceof r("AdsEmptyValue")))
          );
        },
        {
          name:
            i.id +
            ".AdsUEditorCampaignGroupSomeOptInIncrementalConversionOptimizationSelector",
        },
      ),
      s = e;
    l.default = s;
  },
  98,
);
