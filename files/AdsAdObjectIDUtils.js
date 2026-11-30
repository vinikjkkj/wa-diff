__d(
  "AdsAdObjectIDUtils",
  ["AdsObjectTypes"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return { fbid: e, type: r("AdsObjectTypes").ADGROUP };
    }
    function s(e) {
      return { fbid: e, type: r("AdsObjectTypes").CAMPAIGN };
    }
    function u(e) {
      return { fbid: e, type: r("AdsObjectTypes").CAMPAIGN_GROUP };
    }
    function c(t, n) {
      return n === "ad"
        ? e(t)
        : n === "ad_set"
          ? s(t)
          : n === "campaign"
            ? u(t)
            : null;
    }
    function d(e, t) {
      var n = [];
      for (var r of e) {
        var o = c(r, t);
        o != null && n.push(o);
      }
      return n;
    }
    function m(e, t) {
      var n;
      return ((n = c(e.fbid, t)) == null ? void 0 : n.type) === e.type;
    }
    function p(e) {
      return e.fbid;
    }
    ((l.fromAdgroupFBID = e),
      (l.fromCampaignFBID = s),
      (l.fromCampaignGroupFBID = u),
      (l.fromFBIDAndAdObjectLevel = c),
      (l.fromFBIDsAndAdObjectLevel = d),
      (l.isStrongAdObjectIDAtLevel = m),
      (l.toFBID = p));
  },
  98,
);
