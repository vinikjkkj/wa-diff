__d(
  "AdsTypedID",
  ["gkx", "isStringNullOrEmpty"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("gkx")("22395"),
      s = ":Adgroup",
      u = ":Campaign",
      c = ":CampaignGroup";
    function d(t) {
      return !e || r("isStringNullOrEmpty")(t) ? t : t + s;
    }
    function m(t) {
      return !e || r("isStringNullOrEmpty")(t) ? t : t + u;
    }
    function p(t) {
      return !e || r("isStringNullOrEmpty")(t) ? t : t + c;
    }
    function _(e) {
      return e.map(d);
    }
    function f(t) {
      return !e || r("isStringNullOrEmpty")(t) ? t : t.slice(0, -s.length);
    }
    function g(e) {
      return e.map(f);
    }
    function h(t) {
      return !e || r("isStringNullOrEmpty")(t) ? !0 : t.endsWith(s);
    }
    function y(t) {
      return !e || r("isStringNullOrEmpty")(t) ? !0 : t.endsWith(u);
    }
    function C(t) {
      return !e || r("isStringNullOrEmpty")(t) ? !0 : t.endsWith(c);
    }
    ((l.fbidToAdgroupTypedID = d),
      (l.fbidToCampaignTypedID = m),
      (l.fbidToCampaignGroupTypedID = p),
      (l.fbidArrayToAdgroupTypedIDArray = _),
      (l.adgroupTypedIDToFBID = f),
      (l.adgroupTypedIDArrayToFBIDArray = g),
      (l.isAdgroupTypedID = h),
      (l.isCampaignTypedID = y),
      (l.isCampaignGroupTypedID = C));
  },
  98,
);
