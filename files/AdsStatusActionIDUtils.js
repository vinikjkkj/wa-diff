__d(
  "AdsStatusActionIDUtils",
  ["AdsObjectTypes", "FBLogger", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      return e == null || (e.fbid != null && e.type === t && e.fbid === n);
    }
    function s(e, t, n) {
      r("FBLogger")("ads_table_cell_mismatch")
        .addToCategoryKey("status_strong_id")
        .warn(
          "strong ID invalid for status request: callsite=%s objectIDs=%s strongFBID=%s strongType=%s",
          n,
          e.join(","),
          t.fbid,
          t.type,
        );
    }
    function u(t, n) {
      return n == null || !r("gkx")("1574")
        ? { ids: Array.from(t) }
        : t.length !== 1 ||
            !e(n, r("AdsObjectTypes").CAMPAIGN_GROUP, t[0]) ||
            n.fbid == null
          ? (s(t, n, "campaign_group_status"), null)
          : { campaignGroupIDs: [n.fbid] };
    }
    function c(t, n) {
      return n == null || !r("gkx")("1574")
        ? { ids: Array.from(t) }
        : t.length !== 1 ||
            !e(n, r("AdsObjectTypes").ADGROUP, t[0]) ||
            n.fbid == null
          ? (s(t, n, "adgroup_status"), null)
          : { adgroupIDs: [n.fbid] };
    }
    function d(e) {
      var t, n;
      return Array.from(
        (t = (n = e.campaignGroupIDs) != null ? n : e.ids) != null ? t : [],
      );
    }
    function m(e) {
      var t, n;
      return Array.from(
        (t = (n = e.adgroupIDs) != null ? n : e.ids) != null ? t : [],
      );
    }
    ((l.isStrongAdObjectIDValidForStatus = e),
      (l.getCampaignGroupStatusIDPayload = u),
      (l.getAdgroupStatusIDPayload = c),
      (l.getCampaignGroupStatusActionIDs = d),
      (l.getAdgroupStatusActionIDs = m));
  },
  98,
);
