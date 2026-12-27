__d(
  "AddAssetToAssetActions.brands",
  ["$InternalEnum", "AdsDataAtom", "AppLogger.brands"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = n("$InternalEnum").Mirrored([
        "CLEAR_CACHE",
        "ADD_ASSETS_START",
        "ADD_ASSETS_SUCCESS",
        "ADD_ASSETS_FAILURE",
      ]);
    function u() {
      (e || (e = r("AdsDataAtom"))).handleUpdateFromViewAction({
        type: s.CLEAR_CACHE,
      });
    }
    function c(t) {
      (e || (e = r("AdsDataAtom"))).handleUpdateFromViewAction({
        type: s.ADD_ASSETS_START,
        assetType: t,
      });
    }
    function d(t, n) {
      ((e || (e = r("AdsDataAtom"))).handleUpdateFromViewAction({
        type: s.ADD_ASSETS_SUCCESS,
        assetType: t,
        successes: n,
      }),
        r("AppLogger.brands").logForAnalytics(
          r("AppLogger.brands").CATEGORY.ASSET_PERMS,
          "assign_asset_permissions_to_asset_success",
          { assetType: t, objectIDs: n },
        ));
    }
    function m(t, n, o) {
      ((e || (e = r("AdsDataAtom"))).handleUpdateFromViewAction({
        type: s.ADD_ASSETS_FAILURE,
        assetType: t,
        successes: n,
        failures: o,
      }),
        r("AppLogger.brands").logForAnalytics(
          r("AppLogger.brands").CATEGORY.ASSET_PERMS,
          "assign_asset_permissions_to_asset_failure",
          { assetType: t, objectIDs: o },
        ));
    }
    ((l.Actions = s),
      (l.clearCache = u),
      (l.addAssetsStart = c),
      (l.addAssetsSuccess = d),
      (l.addAssetsFailure = m));
  },
  98,
);
