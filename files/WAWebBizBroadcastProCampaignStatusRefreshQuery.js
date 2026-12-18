__d(
  "WAWebBizBroadcastProCampaignStatusRefreshQuery",
  [
    "CometRelay",
    "WAWebBBCampaignIssueLogs",
    "WAWebBizBroadcastProCampaignStatusRefreshQuery.graphql",
    "WAWebBizBroadcastProCampaignStatusRefreshQuery_campaign.graphql",
    "WAWebBusinessBroadcastUserJourneyLogger",
    "WAWebGraphQLServerError",
    "err",
    "relay-runtime",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u =
        e !== void 0
          ? e
          : (e = n(
              "WAWebBizBroadcastProCampaignStatusRefreshQuery_campaign.graphql",
            )),
      c =
        s !== void 0
          ? s
          : (s = n("WAWebBizBroadcastProCampaignStatusRefreshQuery.graphql"));
    function d(e) {
      var t,
        n = o("CometRelay").readInlineData(u, e);
      return {
        canStop: n.bb_pro_can_stop,
        deliveryStatus:
          (t = n.delivery_status_info) == null ? void 0 : t.status,
        displayStatus: n.bb_pro_display_status,
      };
    }
    var m = "bb_pro_delivery_issues";
    function p(e, t, n) {
      var r = o("relay-runtime").getRequest(c);
      return e
        .getNetwork()
        .execute(r.params, { campaignId: t, includeIssues: n }, { force: !0 })
        .map(function (r) {
          var a = Array.isArray(r) ? r : [r];
          for (var i of a)
            if (i.errors != null && i.errors.length > 0)
              throw new (o("WAWebGraphQLServerError").GraphQLServerError)({
                errors: i.errors.map(function (e) {
                  return { code: 0, message: e.message };
                }),
              });
          var l = a.map(function (e) {
            return e.data == null ? null : _(e.data, t, n);
          });
          return (
            l.some(function (e) {
              return e != null;
            }) &&
              o("CometRelay").commitLocalUpdate(e, function (e) {
                for (var t of l) t != null && C(e, t);
              }),
            r
          );
        })
        .do({
          error: function () {
            n &&
              o(
                "WAWebBusinessBroadcastUserJourneyLogger",
              ).BusinessBroadcastUserJourneyLogger.logCampaignIssue(
                o("WAWebBBCampaignIssueLogs").campaignIssuesLoadFailed,
                "refresh",
                t,
              );
          },
        });
    }
    function _(e, t, n) {
      if (!("node" in e))
        throw r("err")("Malformed BB Pro campaign refresh response");
      var o = e.node;
      if (o == null) return null;
      if (
        typeof o != "object" ||
        Array.isArray(o) ||
        !("id" in o) ||
        !("__typename" in o) ||
        !("bb_pro_can_stop" in o) ||
        !("bb_pro_display_status" in o) ||
        !("delivery_status_info" in o) ||
        !("broadcast_insights" in o)
      )
        throw r("err")("Malformed BB Pro campaign refresh response");
      var a = o.__typename;
      if (o.id !== t || a !== "XFBWhatsAppBusinessMMLiteCampaign")
        throw r("err")("Unexpected campaign in BB Pro refresh response");
      var i = o.bb_pro_can_stop,
        l = o.bb_pro_display_status;
      if (i != null && typeof i != "boolean")
        throw r("err")("Invalid can-stop value in BB Pro campaign refresh");
      if (l != null && typeof l != "string")
        throw r("err")("Invalid display status in BB Pro campaign refresh");
      return {
        campaignId: t,
        canStop: i,
        deliveredCount: y(o.broadcast_insights),
        deliveryStatus: h(o.delivery_status_info),
        displayStatus: l,
        issues: f(o, n),
      };
    }
    function f(e, t) {
      if (!t) return null;
      if (
        !("bb_pro_delivery_issues" in e) ||
        !Array.isArray(e.bb_pro_delivery_issues)
      )
        throw r("err")("Invalid issues in BB Pro campaign refresh");
      return e.bb_pro_delivery_issues.map(g);
    }
    function g(e) {
      if (
        e == null ||
        typeof e != "object" ||
        !("issue_key" in e) ||
        !("severity" in e) ||
        !("delivery_impact" in e)
      )
        throw r("err")("Invalid issue in BB Pro campaign refresh");
      var t = e.delivery_impact,
        n = e.issue_key,
        o = e.severity;
      if (typeof n != "string" || typeof o != "string" || typeof t != "string")
        throw r("err")("Invalid issue in BB Pro campaign refresh");
      return { delivery_impact: t, issue_key: n, severity: o };
    }
    function h(e) {
      if (e == null) return null;
      if (typeof e != "object" || Array.isArray(e) || !("status" in e))
        throw r("err")(
          "Invalid delivery information in BB Pro campaign refresh",
        );
      var t = e.status;
      if (t == null || typeof t == "string") return t;
      throw r("err")("Invalid delivery status in BB Pro campaign refresh");
    }
    function y(e) {
      if (e == null) return null;
      if (typeof e != "object" || Array.isArray(e) || !("ads_delivered" in e))
        throw r("err")("Invalid insights in BB Pro campaign refresh");
      var t = e.ads_delivered;
      if (t == null) return null;
      if (typeof t != "object" || Array.isArray(t) || !("count" in t))
        throw r("err")("Invalid delivered metric in BB Pro campaign refresh");
      var n = t.count;
      if (n == null || (typeof n == "number" && Number.isInteger(n) && n >= 0))
        return n;
      throw r("err")("Invalid delivered count in BB Pro campaign refresh");
    }
    function C(e, t) {
      var n,
        r,
        a = e.get(t.campaignId);
      if (a != null) {
        (a.setValue(t.canStop, "bb_pro_can_stop"),
          a.setValue(t.displayStatus, "bb_pro_display_status"),
          b(e, a, t.issues));
        var i = a.getLinkedRecord("delivery_status_info");
        (i == null &&
          t.deliveryStatus != null &&
          ((i = e.create(
            o("relay-runtime").generateUniqueClientID(),
            "XFBBMCampaignDeliveryStatusInfo",
          )),
          a.setLinkedRecord(i, "delivery_status_info")),
          (n = i) == null || n.setValue(t.deliveryStatus, "status"));
        var l = a.getLinkedRecord("broadcast_insights");
        if (
          (l == null &&
            t.deliveredCount != null &&
            ((l = e.create(
              o("relay-runtime").generateUniqueClientID(),
              "WhatsAppBusinessMessagingBroadcastInsights",
            )),
            a.setLinkedRecord(l, "broadcast_insights")),
          l != null)
        ) {
          var s = l.getLinkedRecord("ads_delivered");
          (s == null &&
            t.deliveredCount != null &&
            ((s = e.create(
              o("relay-runtime").generateUniqueClientID(),
              "XFBWhatsAppBusinessMessagingMetricCountData",
            )),
            l.setLinkedRecord(s, "ads_delivered")),
            (r = s) == null || r.setValue(t.deliveredCount, "count"));
        }
      }
    }
    function b(e, t, n) {
      n != null &&
        t.setLinkedRecords(
          n.map(function (t) {
            return e
              .create(
                o("relay-runtime").generateUniqueClientID(),
                "XFBWABBProCampaignDeliveryIssue",
              )
              .setValue(t.issue_key, "issue_key")
              .setValue(t.severity, "severity")
              .setValue(t.delivery_impact, "delivery_impact");
          }),
          m,
        );
    }
    ((l.proCampaignStatusRefreshQuery = c),
      (l.readProCampaignStatus = d),
      (l.fetchProCampaignStatusRefresh = p));
  },
  98,
);
