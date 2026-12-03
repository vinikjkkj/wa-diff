__d(
  "MAIBAURIUtils",
  ["AdsManagerURIUtils", "URI", "justknobx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e) {
      if (!r("justknobx")._("8842")) return typeof e == "string" ? e : "";
      if (typeof e != "string") return "";
      var t = e.trim().toUpperCase();
      return t === "ADS"
        ? "AD"
        : t === "ADSETS"
          ? "ADSET"
          : t === "CAMPAIGNS"
            ? "CAMPAIGN"
            : t;
    }
    function u(e) {
      var t = e.accountId,
        n = e.adObjectIds,
        r = e.adObjectType,
        a = o("AdsManagerURIUtils").getAdsManagerURI("ads_ai", null, {});
      (a.setDomain("adsmanager.facebook.com"), a.setProtocol("https"));
      var i = "campaigns",
        l = {};
      if (n != null && r != null) {
        var u;
        if (n.length === 0) return null;
        var c;
        switch (s(r)) {
          case "CAMPAIGN":
            ((i = "campaigns"), (c = "selected_campaign_ids"));
            break;
          case "ADSET":
            ((i = "adsets"), (c = "selected_adset_ids"));
            break;
          case "AD":
            ((i = "ads"), (c = "selected_ad_ids"));
            break;
          default:
            return null;
        }
        l = ((u = {}), (u[c] = n.join(",")), u);
      }
      return (
        (a = a.setQueryData(babelHelpers.extends({}, l, { act: t }))),
        (a = a.setPath("/adsmanager/manage/" + i)),
        a
      );
    }
    function c(t) {
      var n = t.accountId,
        o = t.currentHref,
        a = t.externalConversationId,
        i = u({ accountId: n });
      if (i == null) return null;
      var l = (e || (e = r("URI"))).tryParseURI(o);
      return (
        l != null &&
          l.getDomain().endsWith(".facebook.com") &&
          (i = i.setDomain(l.setSubdomain(i.getSubdomain()).getDomain())),
        i.addQueryData({ thread_key: a })
      );
    }
    ((l.normalizeMAIBAAdObjectType = s),
      (l.buildAdsManagerDeeplink = u),
      (l.buildAdsManagerChatThreadDeeplink = c));
  },
  98,
);
