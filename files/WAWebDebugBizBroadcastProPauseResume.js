__d(
  "WAWebDebugBizBroadcastProPauseResume",
  [
    "WAWebBizBroadcastProCampaignTableQuery",
    "WAWebBizBroadcastProDeliveryActionQuery",
    "WAWebBizBroadcastProUpdateCampaignAction",
    "WAWebDebugBizBroadcastProCampaignInsights",
    "WAWebDebugBizBroadcastProCampaignIssues",
    "WAWebGraphQLConstants",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 432e3,
      s = 500,
      u = 1e3,
      c = {
        delivery: "ACTIVE",
        display: "ACTIVE",
        pausable: !0,
        readFails: !1,
        resumeBlocked: !1,
        state: "running",
        stoppable: !0,
      };
    function d() {
      return [
        babelHelpers.extends({}, c, {
          delivery: "IN_REVIEW",
          display: "IN_REVIEW",
        }),
        babelHelpers.extends({}, c),
        babelHelpers.extends({}, c, {
          delivery: "SCHEDULED",
          display: "SCHEDULED",
          stoppable: !1,
        }),
        babelHelpers.extends({}, c, { state: "paused" }),
        babelHelpers.extends({}, c, { resumeBlocked: !0, state: "paused" }),
        babelHelpers.extends({}, c, {
          delivery: "COMPLETED",
          display: "COMPLETED",
          pausable: !1,
          stoppable: !1,
        }),
        babelHelpers.extends({}, c, { state: "older_stop" }),
        babelHelpers.extends({}, c, { readFails: !0, state: "paused" }),
      ];
    }
    var m = null,
      p = [],
      _ = [],
      f = [],
      g = [],
      h = [],
      y = null,
      C = null,
      b = null,
      v = null;
    function S(e, t) {
      if ((R(), (m = e), (p = d()), (_ = [].concat(t)), self.fetch !== v)) {
        var n = self.fetch.bind(self),
          r = o("WAWebGraphQLConstants").generateFacebookGraphqlEndpoint();
        ((v = function (t, o) {
          var e,
            a = t instanceof Request ? t.url : String(t),
            i = a === r ? (o == null ? void 0 : o.body) : null;
          return (e = N(i)) != null ? e : P(n(t, o), i);
        }),
          Reflect.set(self, "fetch", v));
      }
    }
    function R() {
      (y == null || y(),
        b == null || b(),
        (m = null),
        (p = []),
        (_ = []),
        (f = []),
        (g = []),
        (h = []),
        (y = null),
        (C = null),
        (b = null));
    }
    function L(e) {
      m = e;
    }
    function E(e) {
      p[e].state = "blocked";
    }
    function k() {
      (y == null || y(), (y = null));
    }
    function I() {
      C = new Promise(function (e) {
        b = e;
      });
    }
    function T() {
      (b == null || b(), (C = null), (b = null));
    }
    function D() {
      return f;
    }
    function x() {
      return g;
    }
    function $() {
      return h;
    }
    async function P(e, t) {
      var n =
        m == null || typeof t != "string"
          ? null
          : o("WAWebDebugBizBroadcastProCampaignIssues").readGraphQLRequest(t);
      if (
        (n == null ? void 0 : n.docID) !==
        o("WAWebBizBroadcastProCampaignTableQuery").proCampaignTableQuery.params
          .id
      )
        return e;
      var r = await (await e).json(),
        a = r.data.viewer.backing_waba;
      return U(
        babelHelpers.extends({}, r, {
          data: babelHelpers.extends({}, r.data, {
            viewer: babelHelpers.extends({}, r.data.viewer, {
              backing_waba: babelHelpers.extends({}, a, {
                wa_bb_pro_campaigns: babelHelpers.extends(
                  {},
                  a.wa_bb_pro_campaigns,
                  {
                    edges: p.map(function (e, t) {
                      return { cursor: String(t), node: O(t) };
                    }),
                  },
                ),
              }),
            }),
          }),
        }),
      );
    }
    function N(e) {
      var t =
          m == null || typeof e != "string"
            ? null
            : o("WAWebDebugBizBroadcastProCampaignIssues").readGraphQLRequest(
                e,
              ),
        n = t == null ? -1 : q(t);
      return t == null || n === -1
        ? null
        : t.docID ===
            o("WAWebBizBroadcastProDeliveryActionQuery").deliveryActionQuery
              .params.id
          ? M(n)
          : t.docID ===
              o("WAWebBizBroadcastProUpdateCampaignAction")
                .stopBizBroadcastProCampaignMutation.params.id
            ? A(n, String(t.variables.status))
            : U({ data: { node: O(n) } });
    }
    function M(e) {
      var t = o(
        "WAWebDebugBizBroadcastProCampaignInsights",
      ).getMockBizBroadcastProCampaignId(e);
      f.push(t);
      var n = w(e),
        r = g;
      return (
        n.then(function () {
          self.setTimeout(function () {
            return r.push(t);
          }, u);
        }),
        n
      );
    }
    function w(e) {
      var t = p[e].readFails
        ? Promise.resolve(
            new Response(
              JSON.stringify({ error: { code: 2, message: "Unavailable" } }),
              { status: s },
            ),
          )
        : U({ data: { node: O(e) } });
      return C == null
        ? t
        : C.then(function () {
            return t;
          });
    }
    function A(e, t) {
      var n,
        a = (n = _.shift()) != null ? n : "applied";
      if (
        (h.push(
          o(
            "WAWebDebugBizBroadcastProCampaignInsights",
          ).getMockBizBroadcastProCampaignId(e) +
            ":" +
            t,
        ),
        a === "network_error")
      )
        return Promise.reject(r("err")("Failed to fetch"));
      F(p[e], t);
      var i = O(e),
        l = U({
          data: {
            update_wa_bb_pro_campaign: {
              bb_pro_can_stop: i.bb_pro_can_stop,
              bb_pro_display_status: i.bb_pro_display_status,
              id: i.id,
            },
          },
        });
      return a !== "held"
        ? l
        : new Promise(function (e) {
            y = function () {
              return e(l);
            };
          });
    }
    function F(e, t) {
      var n = e.state === "running";
      t === "PAUSED" && n && m === "on" && e.pausable
        ? (e.state = "paused")
        : t === "PAUSED" && n && e.stoppable
          ? (e.state = "older_stop")
          : t === "ACTIVE" &&
            e.state === "paused" &&
            m === "on" &&
            !e.resumeBlocked &&
            (e.state = "running");
    }
    function O(t) {
      var n = p[t],
        r = m === "on",
        a = n.state === "running",
        i = n.state === "paused";
      return {
        __typename: "XFBWhatsAppBusinessMMLiteCampaign",
        bb_pro_can_pause: r ? a && n.pausable : null,
        bb_pro_can_resume: r ? i && !n.resumeBlocked : null,
        bb_pro_can_stop: a && n.stoppable,
        bb_pro_display_status: B(n, r),
        broadcast_insights: {
          ads_amount_spent: null,
          ads_delivered: null,
          bid_amount_long: null,
          cta_url_clicks: null,
          currency: null,
          custom_audience_id: null,
          customer_list_name: null,
          first_customer_reply: null,
          lifetime_budget_long: null,
          quick_reply_clicks: null,
          read: null,
          read_rate: null,
          reply_rate: null,
          sent: null,
          start_time: o("WAWebDebugBizBroadcastProCampaignInsights")
            .MOCK_BB_PRO_CAMPAIGN_START_TIME_S,
          stop_time:
            o("WAWebDebugBizBroadcastProCampaignInsights")
              .MOCK_BB_PRO_CAMPAIGN_START_TIME_S + e,
          template: null,
        },
        campaign_name: "Campaign " + String(t + 1),
        delivery_status_info: {
          extra_data: null,
          status: a ? n.delivery : W(n),
        },
        id: o(
          "WAWebDebugBizBroadcastProCampaignInsights",
        ).getMockBizBroadcastProCampaignId(t),
      };
    }
    function B(e, t) {
      return e.state === "running"
        ? e.display
        : e.state === "paused"
          ? t
            ? "PAUSED"
            : "STOPPED"
          : e.state === "older_stop"
            ? "STOPPED"
            : e.state === "blocked"
              ? "NOT_SENDING"
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e.state,
                  );
                })();
    }
    function W(e) {
      return e.state === "blocked" ? "NOT_SENDING" : "OFF";
    }
    function q(e) {
      var t,
        n = (t = e.variables.campaignId) != null ? t : e.variables.campaign_id;
      return p.findIndex(function (e, t) {
        return (
          o(
            "WAWebDebugBizBroadcastProCampaignInsights",
          ).getMockBizBroadcastProCampaignId(t) === String(n)
        );
      });
    }
    function U(e) {
      return Promise.resolve(
        new Response(JSON.stringify(e), {
          headers: { "Content-Type": "application/json" },
          status: 200,
        }),
      );
    }
    ((l.startMockBizBroadcastProPauseResume = S),
      (l.setMockBizBroadcastProPauseResumeGate = L),
      (l.blockMockBizBroadcastProPauseResumeCampaign = E),
      (l.releaseMockBizBroadcastProPauseResumeWrite = k),
      (l.holdMockBizBroadcastProDeliveryActionReads = I),
      (l.releaseMockBizBroadcastProDeliveryActionReads = T),
      (l.getMockBizBroadcastProDeliveryActionReads = D),
      (l.getMockBizBroadcastProShownDeliveryActionAnswers = x),
      (l.getMockBizBroadcastProPauseResumeWrites = $));
  },
  98,
);
