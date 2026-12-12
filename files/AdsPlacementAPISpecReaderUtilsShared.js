__d(
  "AdsPlacementAPISpecReaderUtilsShared",
  ["$InternalEnum", "AdsPlacementConstants", "getByPath"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum").Mirrored(["INSTAGRAM", "MESSENGER", "WHATSAPP"]);
    function s(e) {
      var t = {};
      return (
        o("AdsPlacementConstants").PLACEMENT_FIELD_TO_AD_SET_PATHS.forEach(
          function (n, o) {
            var a = r("getByPath")(e, n);
            t[o] = (a && a.toJS ? a.toJS() : a) || void 0;
          },
        ),
        t
      );
    }
    function u(e, t) {
      var n;
      return !!(
        e != null &&
        (n = e.messenger_positions) != null &&
        n.includes(t)
      );
    }
    function c(t) {
      var n, r, o, a;
      return t !== null &&
        (t == null || (n = t.publisher_platforms) == null
          ? void 0
          : n.includes("messenger")) === !0 &&
        (t == null || (r = t.messenger_positions) == null
          ? void 0
          : r.includes("marketing_messages")) === !0 &&
        (t == null || (o = t.publisher_platforms) == null
          ? void 0
          : o.includes("whatsapp")) !== !0 &&
        (t == null || (a = t.whatsapp_positions) == null
          ? void 0
          : a.includes("marketing_messages")) !== !0
        ? e.MESSENGER
        : e.WHATSAPP;
    }
    function d(e) {
      if (e == null) return !1;
      var t = e.messenger_positions,
        n = e.publisher_platforms;
      return (
        (n == null ? void 0 : n.includes("messenger")) === !0 &&
        (t == null ? void 0 : t.includes("marketing_messages")) === !0
      );
    }
    function m(e) {
      if (e == null) return !1;
      var t = e.publisher_platforms,
        n = e.whatsapp_positions;
      return (
        (t == null ? void 0 : t.includes("whatsapp")) === !0 &&
        (n == null ? void 0 : n.includes("marketing_messages")) === !0
      );
    }
    function p(t) {
      var n = c(t);
      if (n == null) return !1;
      switch (n) {
        case e.MESSENGER:
          return d(t);
        case e.WHATSAPP:
          return m(t);
        default:
          return !1;
      }
    }
    ((l.MarketingMessagingPlacementPlatform = e),
      (l.convertCampaignToPlacementSpec_LEGACY = s),
      (l.isActiveMessengerPosition = u),
      (l.getMarketingMessagingPlacementPlatform = c),
      (l.isMessageMarketingMessengerPlacement = d),
      (l.isMessageMarketingWhatsAppPlacement = m),
      (l.isMessageMarketingPlacement = p));
  },
  98,
);
