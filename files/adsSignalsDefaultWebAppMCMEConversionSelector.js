__d(
  "adsSignalsDefaultWebAppMCMEConversionSelector",
  [
    "AdsAPIObjectives",
    "AdsAccountStore",
    "AdsAppUtils",
    "AdsDeliveryOmnichannelUtils",
    "LoadObject",
    "UsabilityFlow63Utils",
    "adsCreateSelector",
    "adsSignalsSingleDefaultableWebAppMCMEConversionSelector",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          r("adsSignalsSingleDefaultableWebAppMCMEConversionSelector"),
          r("AdsAccountStore").getSelectedAccountID,
        ],
        function (t, n) {
          if (
            t == null ||
            !o(
              "UsabilityFlow63Utils",
            ).is3COConversionEventDefaultingEnabled() ||
            n == null
          )
            return null;
          var e = t.applicationData.id,
            a = r("AdsAppUtils")
              .getSelectableAppPlatformOptions(
                e,
                r("LoadObject").withValue(
                  [
                    {
                      id: e,
                      object_store_urls: t.applicationData.objectStoreUrls,
                    },
                  ],
                  { creatorModuleID: i.id },
                ),
                o("AdsDeliveryOmnichannelUtils").filterAvailableAppPlatforms(
                  r("immutable").Set(
                    r("AdsAppUtils").getPlatformsForObjectives([
                      r("AdsAPIObjectives").CONVERSIONS,
                    ]),
                  ),
                ),
                [],
              )
              .map(function (e) {
                return e.url;
              })
              .filter(Boolean);
          return a.length === 0 ? null : { conversion: t, objectStoreUrls: a };
        },
        { name: i.id + ".adsSignalsDefaultWebAppMCMEConversionSelector" },
      ),
      s = e;
    l.default = s;
  },
  98,
);
