__d(
  "WAMOStatusMediaValidationUtils",
  ["AdsPlacementAssetUtils", "AdsVideoSpecs", "WAMOStatusExpansionGatingUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t, n;
      if (e == null || e.assets == null || e.assetGroupsByAsset == null)
        return !1;
      var r = e.assetGroupsByAsset,
        a = e.assets,
        i =
          a.size === 1
            ? Array.from(a.keys())[0]
            : (t =
                  (n = Array.from(r.entries()).find(function (e) {
                    var t = e[0],
                      n = e[1];
                    return n.includes("WHATSAPP_STATUS");
                  })) == null
                    ? void 0
                    : n[0]) != null
              ? t
              : o("AdsPlacementAssetUtils").getDefaultOrMaxAssetLabel(r);
      if (i == null) return !1;
      var l = a.get(i);
      if (l == null || l.format !== "video") return !1;
      var u = l.video;
      return s(u) !== !1;
    }
    function s(e) {
      var t = e.width / e.height;
      if (
        r("AdsVideoSpecs").WHATSAPP_STATUS.maxWarningAspectRatio != null &&
        t > r("AdsVideoSpecs").WHATSAPP_STATUS.maxWarningAspectRatio + 0.01
      )
        return !1;
      var n = o(
        "WAMOStatusExpansionGatingUtils",
      ).isAdAccountEligibleForLPVExpansion()
        ? 3600
        : r("AdsVideoSpecs").WHATSAPP_STATUS.maxWarningLength;
      return !(n != null && e.length > n);
    }
    l.isSingleVideoValidForStatusFromPlacementAssetSpec = e;
  },
  98,
);
