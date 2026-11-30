__d(
  "AdsPlacementTestHelpers",
  [
    "AdsAPICampaignRecord",
    "AdsAPIObjectives",
    "AdsBuyingTypes",
    "AdsPromotedObjectTypes",
    "LoadObject",
    "immutable",
    "nullthrows",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
      imageAdsPreviewVideo: "1294653877303942",
      videoAdsPreviewVideo: "10150013094781918",
    };
    function s(e, t, n, o, a) {
      return {
        type: "placements/platform",
        key: a || "platform/example",
        name: "Example",
        isEnabled: function () {
          return e;
        },
        positions: r("immutable").OrderedSet(t || []),
        apiPublisherPlatform: n,
        apiPositionsTargetField:
          o ||
          function () {
            return null;
          },
      };
    }
    function u(e, t, n, o, a, i) {
      return (
        o === void 0 && (o = "feed"),
        {
          type: "placements/position",
          key: i || "position/example",
          name: "Example",
          nameWithPlatform: "Facebook Example Position",
          platformKey: "facebook",
          apiPosition: o,
          isEnabled: function () {
            return e;
          },
          getIneligibilityReason: function (n) {
            return t ? null : { type: "GENERIC" };
          },
          getPlacementSpecificPreviewInfo: function () {
            return null;
          },
          isActive: function (t) {
            return n;
          },
          isInactiveByDefault: a || void 0,
          positions: r("immutable").OrderedSet([]),
        }
      );
    }
    function c(t, n, o) {
      return {
        type: "placements/position",
        key: o || "group/example",
        name: "Example",
        nameWithPlatform: "Facebook Example Position",
        platformKey: "facebook",
        apiPosition: "instream_video",
        isEnabled: function () {
          return t;
        },
        isActive: function (t) {
          return !0;
        },
        positions: r("immutable").OrderedSet(n || []),
        getIneligibilityReason: function (t) {
          return null;
        },
        getPlacementSpecificPreviewInfo: function (n) {
          return e;
        },
      };
    }
    function d(e) {
      return babelHelpers.extends(
        {
          capabilities: [],
          objective: r("AdsAPIObjectives").LINK_CLICKS,
          promotedObjectType: r("AdsPromotedObjectTypes").WEBSITE,
          buyingType: r("AdsBuyingTypes").AUCTION,
          spec: {},
        },
        e || {},
      );
    }
    function m(e, t, n) {
      r("observeRuntimeType")(e, "AdsPlacementTestHelpers.testReducer.plugin");
      var o = r("immutable").Map({
          1: r("LoadObject").withValue(
            new (r("AdsAPICampaignRecord"))({ id: "1", targeting: t }),
            { creatorModuleID: i.id },
          ),
        }),
        a = r("nullthrows")(e.adsetReducer);
      return a(o, { action: n }).get("1").getValue().toJS();
    }
    ((l.InstreamPlacementFormatSpecificVideoPreviewInfo = e),
      (l.createExamplePlatformPlugin = s),
      (l.createExamplePositionPlugin = u),
      (l.createFBInstreamVideoExampleGroupPlugin = c),
      (l.createExampleEligibilityInformation = d),
      (l.testReducer = m));
  },
  98,
);
