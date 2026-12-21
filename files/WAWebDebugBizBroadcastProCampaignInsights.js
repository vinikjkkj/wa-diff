__d(
  "WAWebDebugBizBroadcastProCampaignInsights",
  [],
  function (t, n, r, o, a, i) {
    var e = 1767182400,
      l = {
        ads_amount_spent: 1,
        ads_delivered: { count: 20 },
        bid_amount_long: 5e3,
        cta_url_clicks: null,
        currency: "USD",
        custom_audience_id: null,
        customer_list_name: null,
        first_customer_reply: { count: 2 },
        lifetime_budget_long: 200,
        quick_reply_clicks: null,
        read: { count: 10 },
        read_rate: 50,
        reply_rate: 10,
        sent: { count: 25 },
        start_time: e,
        template: null,
      };
    function s() {
      return {
        cursor: "0",
        node: {
          __typename: "XFBWhatsAppBusinessMMLiteCampaign",
          bb_pro_can_stop: !1,
          bb_pro_display_status: "COMPLETED",
          broadcast_insights: l,
          campaign_name: "Insights campaign",
          delivery_status_info: { extra_data: null, status: "COMPLETED" },
          id: "345678901234570",
        },
      };
    }
    var u = 7500;
    function c(e, t) {
      var n = h(0);
      return t == null ||
        typeof e != "string" ||
        !e.includes('"campaignId":"' + n + '"')
        ? {}
        : {
            node: {
              __typename: "XFBWhatsAppBusinessMMLiteCampaign",
              broadcast_insights: babelHelpers.extends({}, t, {
                template: babelHelpers.extends({}, t.template, {
                  cta_url_link_tracking_opted_out: null,
                }),
              }),
              campaignType: "XFBWhatsAppBusinessMMLiteCampaign",
              id: n,
            },
          };
    }
    function d(e) {
      return babelHelpers.extends({}, l, {
        template: {
          element: null,
          header_type: null,
          hsm_components: [
            { buttons: null, example: null, text: e, type: "BODY" },
          ],
        },
      });
    }
    function m(e, t, n) {
      return (
        n === void 0 && (n = !1),
        babelHelpers.extends({}, l, n ? { bid_amount_long: u } : {}, {
          template: {
            element: null,
            header_type: "IMAGE",
            hsm_components: [
              {
                buttons: null,
                example: { header_handle: null, header_url: [t] },
                text: null,
                type: "HEADER",
              },
              { buttons: null, example: null, text: e, type: "BODY" },
            ],
          },
        })
      );
    }
    function p(e, t) {
      return (
        t === void 0 && (t = 0),
        {
          cursor: String(t),
          node: {
            __typename: "XFBWhatsAppBusinessMMLiteCampaign",
            bb_pro_can_stop: !1,
            bb_pro_display_status: "COMPLETED",
            broadcast_insights: e,
            campaign_name: "Media campaign",
            delivery_status_info: { extra_data: null, status: "COMPLETED" },
            id: h(t),
          },
        }
      );
    }
    var _ = 3600,
      f = 0.5;
    function g(e, t, n) {
      return {
        cursor: String(e),
        node: {
          __typename: "XFBWhatsAppBusinessMMLiteCampaign",
          bb_pro_can_stop: !0,
          bb_pro_display_status: t,
          broadcast_insights: n,
          campaign_name: "Campaign " + String(e + 1),
          delivery_status_info: { extra_data: null, status: t },
          id: h(e),
        },
      };
    }
    function h(e) {
      return "34567890123456" + String(e);
    }
    var y = babelHelpers.extends({}, l, {
      ads_amount_spent: 0.4,
      ads_delivered: { count: 4 },
      first_customer_reply: { count: 1 },
      read: { count: 3 },
      read_rate: 75,
      reply_rate: 25,
      sent: { count: 8 },
    });
    function C(e, t, n) {
      return {
        cursor: String(e),
        node: {
          __typename: "XFBWhatsAppBusinessMMLiteCampaign",
          bb_pro_can_stop: !1,
          bb_pro_display_status: t,
          broadcast_insights: n,
          campaign_name: "Campaign " + String(e + 1),
          delivery_status_info: { extra_data: null, status: "ACTIVE" },
          id: h(e),
        },
      };
    }
    ((i.MOCK_BB_PRO_CAMPAIGN_START_TIME_S = e),
      (i.MOCK_BB_PRO_INSIGHTS = l),
      (i.getMockBizBroadcastProInsightsCampaignEdge = s),
      (i.MOCK_BB_PRO_DUPLICATE_SOURCE_BID_CPM = u),
      (i.getMockBizBroadcastProDuplicateSource = c),
      (i.getMockBizBroadcastProTextCampaignInsights = d),
      (i.getMockBizBroadcastProMediaCampaignInsights = m),
      (i.getMockBizBroadcastProMediaCampaignEdge = p),
      (i.MOCK_BB_PRO_ACTIVE_ELAPSED_S = _),
      (i.MOCK_BB_PRO_ACTIVE_AMOUNT_SPENT = f),
      (i.getMockBizBroadcastProLifecycleCampaignEdge = g),
      (i.getMockBizBroadcastProCampaignId = h),
      (i.MOCK_BB_PRO_NOT_SENDING_INSIGHTS = y),
      (i.getMockBizBroadcastProDeliveryIssueCampaignEdge = C));
  },
  66,
);
