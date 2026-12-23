__d(
  "WAWebBizBroadcastProDeliveryActionQuery",
  [
    "WAWebBizBroadcastProCampaignStatusRefreshQuery",
    "WAWebBizBroadcastProDeliveryActionQuery.graphql",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s =
        e !== void 0
          ? e
          : (e = n("WAWebBizBroadcastProDeliveryActionQuery.graphql")),
      u = { type: "stop" },
      c = { type: "pause" };
    function d(e, t) {
      var n;
      if ((e == null ? void 0 : e.id) !== t) return u;
      var r = e == null ? void 0 : e.bb_pro_can_pause,
        a = e == null ? void 0 : e.bb_pro_can_resume,
        i =
          e == null || (n = e.broadcast_insights) == null
            ? void 0
            : n.stop_time,
        l =
          e == null
            ? void 0
            : e.WAWebBizBroadcastProCampaignStatusRefreshQuery_campaign;
      return r == null && a == null
        ? l == null ||
          o(
            "WAWebBizBroadcastProCampaignStatusRefreshQuery",
          ).readProCampaignStatus(l).canStop === !0
          ? u
          : null
        : r === !0
          ? c
          : a === !0 && i != null
            ? { endTimeS: i, type: "resume" }
            : null;
    }
    ((l.deliveryActionQuery = s), (l.getOfferedAction = d));
  },
  98,
);
