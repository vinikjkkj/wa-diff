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
      return babelHelpers.extends({}, l, {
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
      });
    }
    function d(e, t) {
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
            id: f(t),
          },
        }
      );
    }
    var m = 3600,
      p = 0.5;
    function _(e, t, n) {
      return {
        cursor: String(e),
        node: {
          __typename: "XFBWhatsAppBusinessMMLiteCampaign",
          bb_pro_can_stop: !0,
          bb_pro_display_status: t,
          broadcast_insights: n,
          campaign_name: "Campaign " + String(e + 1),
          delivery_status_info: { extra_data: null, status: t },
          id: f(e),
        },
      };
    }
    function f(e) {
      return "34567890123456" + String(e);
    }
    var g = babelHelpers.extends({}, l, {
      ads_amount_spent: 0.4,
      ads_delivered: { count: 4 },
      first_customer_reply: { count: 1 },
      read: { count: 3 },
      read_rate: 75,
      reply_rate: 25,
      sent: { count: 8 },
    });
    function h(e, t, n) {
      return {
        cursor: String(e),
        node: {
          __typename: "XFBWhatsAppBusinessMMLiteCampaign",
          bb_pro_can_stop: !1,
          bb_pro_display_status: t,
          broadcast_insights: n,
          campaign_name: "Campaign " + String(e + 1),
          delivery_status_info: { extra_data: null, status: "ACTIVE" },
          id: f(e),
        },
      };
    }
    ((i.MOCK_BB_PRO_CAMPAIGN_START_TIME_S = e),
      (i.MOCK_BB_PRO_INSIGHTS = l),
      (i.getMockBizBroadcastProInsightsCampaignEdge = s),
      (i.MOCK_BB_PRO_DUPLICATE_SOURCE_BID_CPM = u),
      (i.getMockBizBroadcastProMediaCampaignInsights = c),
      (i.getMockBizBroadcastProMediaCampaignEdge = d),
      (i.MOCK_BB_PRO_ACTIVE_ELAPSED_S = m),
      (i.MOCK_BB_PRO_ACTIVE_AMOUNT_SPENT = p),
      (i.getMockBizBroadcastProLifecycleCampaignEdge = _),
      (i.getMockBizBroadcastProCampaignId = f),
      (i.MOCK_BB_PRO_NOT_SENDING_INSIGHTS = g),
      (i.getMockBizBroadcastProDeliveryIssueCampaignEdge = h));
  },
  66,
);
