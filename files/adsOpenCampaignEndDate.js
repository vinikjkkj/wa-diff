__d(
  "adsOpenCampaignEndDate",
  [
    "AdsAPICampaignPaths",
    "AdsAdObjectUtils",
    "AdsToggleSource",
    "JSResourceForInteraction",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("JSResourceForInteraction")("AdsMgmtDrawerActions").__setRef(
        "adsOpenCampaignEndDate",
      ),
      s = r("immutable").List(r("AdsAPICampaignPaths").END_TIME);
    function u(t) {
      var n,
        a,
        i,
        l,
        u =
          (n =
            (a =
              (i = o("AdsAdObjectUtils").getCampaignID("ad_set", t.objectID)) !=
              null
                ? i
                : o("AdsAdObjectUtils").getCampaignID("ad", t.objectID)) != null
              ? a
              : (l = t.adgroup) == null
                ? void 0
                : l.adset_id) != null
            ? n
            : t.campaignID;
      u != null &&
        e.load().then(function (e) {
          e.openTarget(
            "EDITOR_DRAWER",
            [u],
            "ad_set",
            r("AdsToggleSource").editor_error_card_fix_cta,
            !1,
            s,
          );
        });
    }
    l.default = u;
  },
  98,
);
