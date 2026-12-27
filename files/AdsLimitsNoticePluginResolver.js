__d(
  "AdsLimitsNoticePluginResolver",
  ["AdsLimitsNoticePlugins", "FBLogger", "adsMemoizeWithArgs"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.isAdmin,
        n = e.level,
        o = e.scope;
      r("FBLogger")("am_feature_ads_limit_reached").warn(
        "AdsLimitsNoticePluginResolver returning more than one plugin for: Scope: %s isAdmin: %s Level: %s",
        o,
        t.toString(),
        n,
      );
    }
    function s(t) {
      var n = t.isAdmin,
        o = t.level,
        a = t.scope,
        i = r("AdsLimitsNoticePlugins")
          .withShape({ isAdmin: n, scope: a, level: o })
          .getList();
      return (i.size > 1 && e({ isAdmin: n, level: o, scope: a }), i.get(0));
    }
    var u = { resolve: r("adsMemoizeWithArgs")(s, c, i.id) };
    function c(e) {
      return e.scope + "|" + e.level + "|" + e.isAdmin.toString();
    }
    var d = u;
    l.default = d;
  },
  98,
);
