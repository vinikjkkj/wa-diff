__d(
  "AdsAdObjectRelayIDUtils",
  ["$InternalEnum", "AdsUEditorHostIDs", "adsObserveRuntimeType", "err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum")({
      ADGROUP: "adgroup",
      CAMPAIGN: "campaign",
      CAMPAIGN_GROUP: "campaign_group",
    });
    function s(e) {
      return e;
    }
    function u(e) {
      return e;
    }
    function c(t) {
      var n = t.split(",");
      if (n.length !== 3) throw r("err")("Cannot parse relayID " + t);
      var o = n[0],
        a = n[1],
        i = n[2],
        l = e.cast(i);
      if (l == null)
        throw r("err")("Cannot parse adObjectLevel " + i + " from " + t);
      return { adObjectLevel: l, hostID: a != null ? a : "", id: o };
    }
    function d(e, t, n) {
      if (e.includes(",")) throw r("err")("Cannot encode ID with comma " + e);
      if (t.includes(","))
        throw r("err")("Cannot encode hostID with comma " + t);
      return e + "," + t + "," + n;
    }
    function m(e, t, n) {
      return e.map(function (e) {
        return d(e, t, n);
      });
    }
    function p(e, t) {
      o("adsObserveRuntimeType").adsObserveRuntimeType(
        "encode_ad_object_relay_ids",
        "ReadonlyArray<FBID>",
        e,
      );
      var n = e;
      return n
        .filter(function (e) {
          return typeof e == "string";
        })
        .map(function (e) {
          return d(e, t.hostID, t.adObjectLevel);
        });
    }
    function _(e, t) {
      return p(e, t);
    }
    function f(e) {
      return e;
    }
    function g(e) {
      return e;
    }
    function h(e) {
      return e.join("|");
    }
    function y(e) {
      return e === ""
        ? []
        : e.split("|").map(function (e) {
            return e;
          });
    }
    function C(t) {
      switch (t) {
        case "ad":
          return e.ADGROUP;
        case "ad_set":
          return e.CAMPAIGN;
        case "campaign":
          return e.CAMPAIGN_GROUP;
        default:
          throw r("err")(
            "Cannot convert level " + t + " to AdsUEditorAdObjectLevels",
          );
      }
    }
    function b(t) {
      return t.map(function (t) {
        return d(t, r("AdsUEditorHostIDs").EDITING, e.ADGROUP);
      });
    }
    function v(t) {
      return t.map(function (t) {
        return d(t, r("AdsUEditorHostIDs").EDITING, e.CAMPAIGN);
      });
    }
    function S(t) {
      return t.map(function (t) {
        return d(t, r("AdsUEditorHostIDs").EDITING, e.CAMPAIGN_GROUP);
      });
    }
    ((l.AdsUEditorAdObjectLevels = e),
      (l.stringToAdObjectRelayID = s),
      (l.adObjectRelayIDToString = u),
      (l.decodeAdObjectRelayID = c),
      (l.encodeAdObjectRelayID = d),
      (l.encodeAdObjectRelayIDArray = m),
      (l.encodeAdObjectRelayIDsWithContext = p),
      (l.encodeCampaignGroupRelayIDsWithContext = _),
      (l.stringToAdObjectRelayIDArray = f),
      (l.adObjectRelayIDArrayToString = g),
      (l.encodeAdObjectRelayIDArrayToString = h),
      (l.decodeAdObjectRelayIDArrayToArray = y),
      (l.adObjectLevelsTypeToAdsUEditorAdObjectLevels = C),
      (l.encodeEditingAdgroupRelayIDs = b),
      (l.encodeEditingCampaignRelayIDs = v),
      (l.encodeEditingCampaignGroupRelayIDs = S));
  },
  98,
);
