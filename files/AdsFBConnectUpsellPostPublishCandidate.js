__d(
  "AdsFBConnectUpsellPostPublishCandidate",
  ["TypeCoercionUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      if (t == null || !/^[1-9]\d*$/.test(t))
        return { candidate: null, reason: "invalid_account_id" };
      var n = e.filter(function (e) {
          return e.ad_object_type === "campaign";
        }),
        r = e.filter(function (e) {
          return e.ad_object_type === "ad";
        }),
        a = {
          adgroups: String(r.length),
          campaign_groups: String(n.length),
          fragments: String(e.length),
        },
        i = n.length === 1 ? n[0] : null,
        l = r.length === 1 ? r[0] : null;
      if (i == null)
        return { candidate: null, details: a, reason: "campaign_group_count" };
      if (l == null)
        return { candidate: null, details: a, reason: "adgroup_count" };
      if (i.action !== "add") {
        var s;
        return {
          candidate: null,
          details: { action: String((s = i.action) != null ? s : "none") },
          reason: "campaign_group_not_new",
        };
      }
      if (l.action !== "add") {
        var u;
        return {
          candidate: null,
          details: { action: String((u = l.action) != null ? u : "none") },
          reason: "adgroup_not_new",
        };
      }
      if (i.account_id == null || l.account_id == null)
        return { candidate: null, reason: "account_missing" };
      if (
        i.account_id.replace(/^act_/, "") !== t ||
        l.account_id.replace(/^act_/, "") !== t
      )
        return { candidate: null, reason: "account_mismatch" };
      var c = o("TypeCoercionUtils").coerceMaybeNumberToString(i.ad_object_id),
        d = o("TypeCoercionUtils").coerceMaybeNumberToString(l.ad_object_id);
      return c == null ||
        d == null ||
        !/^[1-9]\d*$/.test(c) ||
        !/^[1-9]\d*$/.test(d)
        ? { candidate: null, reason: "invalid_object_ids" }
        : {
            candidate: { adAccountID: t, adgroupID: d, campaignGroupID: c },
            reason: "found",
          };
    }
    function s(t, n) {
      return e(t, n).candidate;
    }
    ((l.getFBConnectPostPublishCandidateResult = e),
      (l.getFBConnectPostPublishCandidate = s));
  },
  98,
);
