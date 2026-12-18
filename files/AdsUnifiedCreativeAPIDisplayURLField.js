__d(
  "AdsUnifiedCreativeAPIDisplayURLField",
  [
    "AdsAPIAdgroupPaths",
    "AdsAdgroupRecordAccessors",
    "AdsAssetFeedFieldUtils",
    "AdsAssetFeedUtils",
    "AdsCreativeFlexAssetUtils",
    "AdsMultiMediaUtils",
    "AdsUEditorSelectorUtils",
    "AdsUnifiedCreativeAPIFieldFactory",
    "immutable",
    "qex",
    "shallowEqual",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "";
    function s(e, t, n) {
      var o = n(e, t);
      if (o)
        return r("shallowEqual")(
          r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC.LINK_DATA.CAPTION,
          o,
        )
          ? [
              r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC.LINK_DATA
                .CALL_TO_ACTION.VALUE.CAPTION,
              o,
            ]
          : [o];
    }
    function u(e, t, n) {
      if (
        o("AdsMultiMediaUtils").isPrimaryMediaDestinationCustomizationEnabled(
          "silent",
        ) &&
        o("AdsCreativeFlexAssetUtils").hasMultiMediaAssetsOfSource(
          e,
          "multi_media",
        )
      ) {
        var a,
          i =
            (a = r(
              "AdsAdgroupRecordAccessors",
            ).creative.media_sourcing_spec.destinations.get(e)) == null ||
            (a = a.get(0)) == null
              ? void 0
              : a.get("display_url");
        if (typeof i == "string" && i.length > 0) return i;
      }
      var l = s(e, t, n);
      if (l)
        for (var u of l) {
          var c = e.getIn(u);
          if (c !== void 0) return c;
        }
    }
    var c = o("AdsUnifiedCreativeAPIFieldFactory").createCustom(
      "displayURL",
      function (t) {
        return {
          aggregate: o("AdsUEditorSelectorUtils").memoizeBulkAggregation(
            function (n) {
              return n.map(function (n) {
                var a = n.adgroup,
                  i = n.adgroupSpecPathPlugin,
                  l = u(a, i, t.getPath),
                  s = o("AdsAssetFeedUtils").isAutomaticFlow(a);
                return (o(
                  "AdsAssetFeedUtils",
                ).isAdgroupUsingNonDofAssetFeedSpec(a) &&
                  !o("AdsAssetFeedUtils").isFormatAutomationAdgroupFromRecord(
                    a,
                  )) ||
                  s ||
                  (l instanceof r("immutable").List &&
                    r("qex")._("5048") === !0)
                  ? o("AdsAssetFeedFieldUtils").getAssetAtIndex(
                      l,
                      "display_url",
                      o("AdsAssetFeedFieldUtils").getDefaultAssetIndex(
                        a,
                        "link_urls",
                      ),
                    ) || e
                  : o("AdsAssetFeedFieldUtils").getNonAssetFeedValue(l) || e;
              });
            },
          ),
        };
      },
    );
    l.AdsUnifiedCreativeAPIDisplayURLField = c;
  },
  98,
);
