__d(
  "WAWebDebugBizBroadcastPro",
  [
    "WATimeUtils",
    "WAWebBizBroadcastDeviceCapabilityCommon",
    "WAWebBizBroadcastProLocalCampaignCardAction",
    "WAWebBizBroadcastProOnboardingStatus",
    "WAWebBizBroadcastProUpdateCampaignAction",
    "WAWebBroadcastListAction",
    "WAWebCommonAdsTypes",
    "WAWebDebugBizBroadcastChatUtils",
    "WAWebDebugBizBroadcastProCampaignInsights",
    "WAWebDebugBizBroadcastProCampaignIssues",
    "WAWebFetchAdAccountToken",
    "WAWebGraphQLConstants",
    "WAWebUserPrefsCTWA",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      (o(
        "WAWebBizBroadcastDeviceCapabilityCommon",
      ).saveBizBroadcastProCapabilityToStorage(!0),
        o(
          "WAWebBizBroadcastProOnboardingStatus",
        ).debugSetBizBroadcastProOnboardingStatus(
          o("WAWebBizBroadcastProOnboardingStatus").BBProOnboardingStatus
            .ELIGIBLE_TO_ONBOARD,
        ),
        o(
          "WAWebBizBroadcastProOnboardingStatus",
        ).debugSetBizBroadcastProOnboardingHistory(!0));
    }
    ((e.doc =
      "Force BB Pro capability and a disconnected eligible_to_onboard status (E2E)"),
      (e.paramsToExecute = []));
    function s() {
      (o(
        "WAWebBizBroadcastDeviceCapabilityCommon",
      ).saveBizBroadcastProCapabilityToStorage(!0),
        o(
          "WAWebBizBroadcastProOnboardingStatus",
        ).debugSetBizBroadcastProOnboardingStatus(
          o("WAWebBizBroadcastProOnboardingStatus").BBProOnboardingStatus
            .ELIGIBLE_TO_ONBOARD,
        ),
        o(
          "WAWebBizBroadcastProOnboardingStatus",
        ).debugSetBizBroadcastProOnboardingHistory(!1));
    }
    ((s.doc =
      "Force BB Pro capability and a first-time eligible_to_onboard status (E2E)"),
      (s.paramsToExecute = []));
    function u() {
      (o(
        "WAWebBizBroadcastDeviceCapabilityCommon",
      ).saveBizBroadcastProCapabilityToStorage(!0),
        o(
          "WAWebBizBroadcastProOnboardingStatus",
        ).debugSetBizBroadcastProOnboardingStatus(
          o("WAWebBizBroadcastProOnboardingStatus").BBProOnboardingStatus
            .ONBOARDED,
        ));
    }
    ((u.doc =
      "Force BB Pro capability and onboarding status to onboarded (E2E)"),
      (u.paramsToExecute = []));
    function c() {
      (u(), ke("empty"));
    }
    ((c.doc =
      "Set up an onboarded BB Pro account with no campaigns or audiences (E2E)"),
      (c.paramsToExecute = []));
    function d(e) {
      (e === void 0 && (e = []),
        p(e, function () {
          return dt();
        }));
    }
    ((d.doc =
      "Set up an onboarded BB Pro account with in review, active, completed and not approved campaigns (E2E)"),
      (d.paramsToExecute = []));
    function m() {
      p([], function () {
        var e = dt();
        return [].concat(
          e,
          dt(
            [["SCHEDULED", "SCHEDULED", !1]],
            o("WATimeUtils").unixTime() + it,
            e.length,
          ),
          dt(
            [
              ["SCHEDULED", "PROCESSING", !1],
              ["STOPPED", "OFF", !1],
            ],
            o("WAWebDebugBizBroadcastProCampaignInsights")
              .MOCK_BB_PRO_CAMPAIGN_START_TIME_S,
            e.length + 1,
          ),
        );
      });
    }
    ((m.doc =
      "Add separate scheduled, processing and already-stopped campaigns to the Stop availability fixture (E2E)"),
      (m.paramsToExecute = []));
    function p(e, t) {
      (u(), (he = [].concat(e)), (ye = new Set()), ke("empty", t()));
    }
    function _() {
      (u(),
        ke("empty", [
          o(
            "WAWebDebugBizBroadcastProCampaignInsights",
          ).getMockBizBroadcastProInsightsCampaignEdge(),
        ]));
    }
    ((_.doc =
      "Set up an onboarded BB Pro account with one completed campaign: 25 sent, 20 delivered, 10 read, 2 replies (E2E)"),
      (_.paramsToExecute = []));
    function f(e, t, n) {
      (n === void 0 && (n = 1),
        u(),
        ke(
          "empty",
          mt(0, e),
          Array.from({ length: n }, function (n, r) {
            return mt(e + r * t, t);
          }),
        ));
    }
    f.doc =
      "Set up an onboarded BB Pro account with consecutive pages of completed campaigns (E2E)";
    async function g(e, t) {
      (E(),
        (ue = []),
        (Re = o(
          "WAWebDebugBizBroadcastProCampaignInsights",
        ).getMockBizBroadcastProTextCampaignInsights(t)),
        F(),
        await o(
          "WAWebDebugBizBroadcastChatUtils",
        ).createLocalBizBroadcastProCampaignCard({
          audienceId: V,
          audienceName: H,
          campaignId: o(
            "WAWebDebugBizBroadcastProCampaignInsights",
          ).getMockBizBroadcastProCampaignId(0),
          message: e,
        }));
    }
    g.doc =
      "Seed a local text-only campaign card and intercept its Duplicate source read (E2E)";
    function h(e, t, n, a) {
      n === void 0 && (n = !1);
      var i = a === void 0 ? {} : a,
        l = i.includeComparisonCampaign,
        s = l === void 0 ? !1 : l;
      if (n && s)
        throw r("err")(
          "The Duplicate and comparison campaign fixtures are separate",
        );
      var c = o(
        "WAWebDebugBizBroadcastProCampaignInsights",
      ).getMockBizBroadcastProMediaCampaignInsights(
        e,
        new URL(t, self.location.origin).href,
        n,
      );
      u();
      var d = s
        ? [
            o(
              "WAWebDebugBizBroadcastProCampaignInsights",
            ).getMockBizBroadcastProLifecycleCampaignEdge(
              0,
              "ACTIVE",
              babelHelpers.extends(
                {},
                o("WAWebDebugBizBroadcastProCampaignInsights")
                  .MOCK_BB_PRO_INSIGHTS,
                {
                  ads_delivered: { count: 7 },
                  customer_list_name: "Repeat customers",
                  lifetime_budget_long: 500,
                },
              ),
            ),
            o(
              "WAWebDebugBizBroadcastProCampaignInsights",
            ).getMockBizBroadcastProMediaCampaignEdge(
              babelHelpers.extends({}, c, {
                customer_list_name: "Spring sale customers",
              }),
              1,
            ),
          ]
        : [
            o(
              "WAWebDebugBizBroadcastProCampaignInsights",
            ).getMockBizBroadcastProMediaCampaignEdge(c),
          ];
      (ke("empty", d), (Re = n ? c : null));
    }
    h.doc =
      "Set up a completed media campaign, optionally after a distinct active campaign, and optionally serve the media campaign as a Duplicate source (E2E)";
    function y() {
      var e;
      u();
      var t =
        o("WATimeUtils").unixTime() -
        (e = o("WAWebDebugBizBroadcastProCampaignInsights"))
          .MOCK_BB_PRO_ACTIVE_ELAPSED_S;
      ke("empty", [
        e.getMockBizBroadcastProLifecycleCampaignEdge(
          0,
          "IN_REVIEW",
          babelHelpers.extends({}, e.MOCK_BB_PRO_INSIGHTS, {
            ads_amount_spent: null,
            ads_delivered: null,
            first_customer_reply: null,
            read: null,
            read_rate: null,
            reply_rate: null,
            sent: null,
            start_time: t,
          }),
        ),
        e.getMockBizBroadcastProLifecycleCampaignEdge(
          1,
          "ACTIVE",
          babelHelpers.extends({}, e.MOCK_BB_PRO_INSIGHTS, {
            ads_amount_spent: e.MOCK_BB_PRO_ACTIVE_AMOUNT_SPENT,
            start_time: t,
          }),
        ),
      ]);
    }
    ((y.doc =
      "Set up an onboarded BB Pro account with an in review campaign and an active campaign that started an hour ago: 25 sent, 20 delivered, 10 read, 2 replies (E2E)"),
      (y.paramsToExecute = []));
    function C(e) {
      (e === void 0 && (e = null),
        u(),
        (le = !0),
        (se = e),
        (ue = []),
        (me = !1),
        L(),
        ke("audience_only"));
    }
    ((C.doc =
      "Set up an onboarded BB Pro account with an audience and a payment method whose campaign create succeeds in review, optionally capping the max bid at the given CPM in the smallest currency unit (E2E)"),
      (C.paramsToExecute = []));
    function b() {
      return ue;
    }
    b.doc = "Read start times from intercepted BB Pro campaign creates (E2E)";
    function v() {
      (de == null || de(),
        (ce = new Promise(function (e) {
          de = e;
        })));
    }
    ((v.doc =
      "Hold funded BB Pro campaign create responses until released, listing one in review campaign per create request (E2E)"),
      (v.paramsToExecute = []));
    function S() {
      de == null || de();
    }
    ((S.doc =
      "Answer held funded BB Pro campaign creates; later creates are answered at once and each still lists a campaign until the next funded setup or restore (E2E)"),
      (S.paramsToExecute = []));
    function R() {
      me = !0;
    }
    ((R.doc =
      "Reject the next funded BB Pro campaign create like an offline fetch, listing no campaign for it; later creates succeed (E2E)"),
      (R.paramsToExecute = []));
    function L() {
      (de == null || de(), (de = null), (ce = null));
    }
    function E() {
      (u(), ke("audience_only"));
    }
    ((E.doc =
      "Set up an onboarded BB Pro account with an audience and no campaigns (E2E)"),
      (E.paramsToExecute = []));
    function k() {
      (u(), ke("multi_audience"));
    }
    ((k.doc =
      "Set up an onboarded BB Pro account with three audiences, each with its own recipients, and no campaigns (E2E)"),
      (k.paramsToExecute = []));
    function I(e) {
      (u(), (ve = e), ke("multi_audience"));
    }
    I.doc =
      "Set up the multi-audience BB Pro home plus a Loyal customers audience with the given number of recipients, Customer 01 onwards, served one requested page at a time (E2E)";
    function T() {
      (k(), (ie = 1));
    }
    ((T.doc =
      "Set up the multi-audience BB Pro home whose first audience details read is still processing and later reads are settled (E2E)"),
      (T.paramsToExecute = []));
    function D() {
      (k(), (Le = new Map()));
    }
    ((D.doc =
      "Set up the multi-audience BB Pro home whose audience edits add and remove recipients until the next setup or restore (E2E)"),
      (D.paramsToExecute = []));
    function x() {
      (u(), ke("deletable_audience"));
    }
    ((x.doc =
      "Set up an onboarded BB Pro account with one audience whose delete succeeds and leaves no audiences, and no campaigns (E2E)"),
      (x.paramsToExecute = []));
    function $(e) {
      (u(), (pe = e), ke("empty"));
    }
    $.doc =
      "Set up an empty onboarded BB Pro account whose Message limits show the given business verification status (E2E)";
    function P(e) {
      (u(), (_e = e), ke("audience_only"));
    }
    P.doc =
      "Set up an onboarded BB Pro account with an audience whose ad account pays with the given ad credits balance label (E2E)";
    function N() {
      (u(), (fe = !0), ke("empty"));
    }
    ((N.doc =
      "Set up an empty onboarded BB Pro account whose customer base has 2,100 - 2,500 subscribed recipients (E2E)"),
      (N.paramsToExecute = []));
    function M() {
      var e;
      (u(),
        ke("empty", [
          (e = o(
            "WAWebDebugBizBroadcastProCampaignInsights",
          )).getMockBizBroadcastProDeliveryIssueCampaignEdge(
            0,
            "SENDING_LIMITED",
            e.MOCK_BB_PRO_INSIGHTS,
          ),
          e.getMockBizBroadcastProDeliveryIssueCampaignEdge(
            1,
            "NOT_SENDING",
            e.MOCK_BB_PRO_NOT_SENDING_INSIGHTS,
          ),
        ]));
    }
    ((M.doc =
      "Set up an onboarded BB Pro account with a sending limited campaign (25 sent, 20 delivered, 10 read, 2 replies) and a not sending campaign (8 sent, 4 delivered, 3 read, 1 reply), both started more than two days ago (E2E)"),
      (M.paramsToExecute = []));
    function w(e, t) {
      (t === void 0 && (t = "none"),
        u(),
        ke("audience_only"),
        o(
          "WAWebDebugBizBroadcastProCampaignIssues",
        ).startMockBizBroadcastProCampaignIssues(e, t, {
          audienceId: V,
          audienceName: H,
          insights: o("WAWebDebugBizBroadcastProCampaignInsights")
            .MOCK_BB_PRO_NOT_SENDING_INSIGHTS,
          paymentMethodLabel: X,
        }));
    }
    ((w.doc =
      "Set up a BB Pro campaign with a delivery issues fixture and billing (E2E)"),
      (w.paramsToExecute = ["several_issues", "none"]));
    function A() {
      (d(), (Se = 1));
    }
    ((A.doc =
      "Set up BB Pro campaigns Home whose first campaigns query fails with a network error (E2E)"),
      (A.paramsToExecute = []));
    function F() {
      if (te == null)
        throw r("err")(
          "seedBizBroadcastProMockAdAccountToken needs a Debug.setupBizBroadcastPro*() GraphQL mock first",
        );
      B() ||
        (o("WAWebFetchAdAccountToken").setToken(
          o("WAWebCommonAdsTypes").asAdAccountToken({ bp_id: K, token: Q }),
        ),
        (ne = !0));
    }
    ((F.doc =
      "Seed a fake ad-account token for mocked BB Pro screens only; it persists to prefs, so never use it for real Core sends and clear it after (E2E)"),
      (F.paramsToExecute = []));
    function O() {
      var e,
        t =
          (e = o("WAWebUserPrefsCTWA").getAdAccountToken()) == null
            ? void 0
            : e.token,
        n = t === Q || (t == null && ne);
      ((ne = !1), n && o("WAWebFetchAdAccountToken").markTokenAsInvalid());
    }
    ((O.doc =
      "Clear the fake BB Pro ad-account token, also after a reload (E2E)"),
      (O.paramsToExecute = []));
    function B() {
      var e,
        t =
          (e = o("WAWebUserPrefsCTWA").getAdAccountToken()) == null
            ? void 0
            : e.token;
      return t != null && t !== Q;
    }
    var W = "1234567890123456",
      q = "1234567890123457",
      U = "1234567890123458",
      V = "1234567890123459",
      H = "Recording audience",
      G = 25,
      z = "1234567890123460",
      j = "1234567890123461",
      K = "1234567890123462",
      Q = "bb-pro-mock-ad-account-token",
      X = "Visa ending in 4242",
      Y = 250,
      J = {
        phone_number_status: { waba_display_phone_number: "+1 555-010-0199" },
      },
      Z = {
        business_object_name: null,
        is_subscriber_pool_empty: !1,
        name: null,
        subscriber_pool_audience_size: { lower_bound: 2100, upper_bound: 2500 },
      },
      ee = 1767182400,
      te = null,
      ne = !1,
      re = [],
      oe = [],
      ae = "empty",
      ie = 0,
      le = !1,
      se = null,
      ue = [],
      ce = null,
      de = null,
      me = !1,
      pe = null,
      _e = null,
      fe = !1,
      ge = !1,
      he = [],
      ye = new Set(),
      Ce = null,
      be = new Map(),
      ve = null,
      Se = 0,
      Re = null,
      Le = null;
    function Ee(e) {
      var t = e === void 0 ? {} : e,
        n = t.subscriberPoolEmpty,
        r = n === void 0 ? !1 : n;
      ((ge = r), ke("empty"));
    }
    function ke(e, t, n) {
      if (
        (t === void 0 && (t = []),
        n === void 0 && (n = []),
        (ae = e),
        (ie = 0),
        (re = t),
        o(
          "WAWebDebugBizBroadcastProCampaignIssues",
        ).clearMockBizBroadcastProCampaignIssues(),
        (oe = n),
        (Re = null),
        (Le = null),
        te == null)
      ) {
        var a = self.fetch.bind(self),
          i = o("WAWebGraphQLConstants").generateFacebookGraphqlEndpoint();
        te = function () {
          Reflect.set(self, "fetch", a);
        };
        var l = 0;
        Reflect.set(self, "fetch", function (e, t) {
          var n,
            s,
            u = e instanceof Request ? e.url : String(e);
          if (u !== i) return a(e, t);
          var c = t == null ? void 0 : t.body;
          if (Fe(c)) return Promise.reject(r("err")("Failed to fetch"));
          var d = (n = (s = Oe(c)) != null ? s : rt(c)) != null ? n : Be(c);
          if (d != null) return d;
          var m = qe(c) ? ce : null,
            p = "234567890123456" + String(l);
          return (
            (l += 1),
            xe(
              babelHelpers.extends(
                {
                  data: babelHelpers.extends(
                    {},
                    Te.reduce(function (e, t) {
                      return babelHelpers.extends({}, e, t(c));
                    }, {}),
                    {
                      create_wa_marketing_messages_custom_audience: {
                        custom_audience_id: p,
                      },
                    },
                  ),
                },
                o(
                  "WAWebDebugBizBroadcastProCampaignIssues",
                ).takeMockBizBroadcastProCampaignIssuesErrors(c),
              ),
            ).then(function (e) {
              var t;
              return (t =
                m == null
                  ? void 0
                  : m.then(function () {
                      return e;
                    })) != null
                ? t
                : e;
            })
          );
        });
      }
    }
    ((Ee.doc = "Mock BB Pro audience GraphQL responses (E2E)"),
      (Ee.paramsToExecute = []));
    var Ie = "bb-pro-campaigns-next-page",
      Te = [
        Xe,
        Ye,
        et,
        Me,
        function (e) {
          return o(
            "WAWebDebugBizBroadcastProCampaignInsights",
          ).getMockBizBroadcastProDuplicateSource(e, Re);
        },
        tt,
        o("WAWebDebugBizBroadcastProCampaignIssues")
          .getMockBizBroadcastProCampaignIssuesStatus,
        ot,
        We,
        De,
      ];
    function De(e) {
      var t, n;
      return {
        viewer: {
          backing_waba: babelHelpers.extends(
            {},
            we(),
            {
              id: W,
              is_custom_param_restricted_for_first_party_paid_messaging: !1,
              name: "BB Pro test business",
              owner_business: {
                id: q,
                marketing_message_whatsapp_event_sharing_consent: null,
              },
            },
            fe ? J : {},
            {
              wa_bb_pro_campaigns: {
                edges:
                  (t = o(
                    "WAWebDebugBizBroadcastProCampaignIssues",
                  ).getMockBizBroadcastProCampaignIssuesEdges(e)) != null
                    ? t
                    : re,
                page_info: Pe(),
              },
              wa_bb_pro_custom_audiences: {
                edges:
                  ae === "audience_only"
                    ? [
                        {
                          node: {
                            id: V,
                            name: H,
                            operation_status: { status_code: "NO_STATUS" },
                            subscriber_size: G,
                          },
                        },
                      ]
                    : Ze(),
              },
            },
          ),
        },
        xfb_whatsapp_bb_pro: babelHelpers.extends(
          {
            ad_account: babelHelpers.extends(
              { id: z },
              (n = o(
                "WAWebDebugBizBroadcastProCampaignIssues",
              ).getMockBizBroadcastProCampaignIssuesBilling()) != null
                ? n
                : Ve(le, _e),
              { currency_code_enum: "USD" },
            ),
            default_subscriber_pool: $e(),
            sending_restriction: {
              is_sending_allowed: !0,
              minimum_scheduled_send_lead_time_seconds: 3600,
              upsell_business_verification: !1,
            },
          },
          He(pe),
        ),
      };
    }
    function xe(e) {
      return Promise.resolve(
        new Response(JSON.stringify(e), {
          headers: { "Content-Type": "application/json" },
          status: 200,
        }),
      );
    }
    function $e() {
      return fe
        ? babelHelpers.extends({ id: U }, Z)
        : ge
          ? { id: U, is_subscriber_pool_empty: !0 }
          : { id: U };
    }
    function Pe(e) {
      e === void 0 && (e = 0);
      var t = e < oe.length;
      return { end_cursor: t ? Ne(e) : null, has_next_page: t };
    }
    function Ne(e) {
      return Ie + "-" + String(e);
    }
    function Me(e) {
      if (typeof e != "string") return {};
      var t = e,
        n = oe.findIndex(function (e, n) {
          return t.includes('"after":"' + Ne(n) + '"');
        }),
        r = oe[n];
      return r == null
        ? {}
        : {
            node: {
              __typename: "WhatsAppBusinessAccount",
              id: W,
              wa_bb_pro_campaigns: { edges: r, page_info: Pe(n + 1) },
            },
          };
    }
    function we() {
      return se != null ? { audience_send_max_bid_amount: se } : {};
    }
    function Ae(e) {
      return e == null
        ? {
            payment_section_details: null,
            required_action: {
              action: {
                label: null,
                wizard_name: "ADD_PM",
                wizard_props_json: "{}",
              },
              message: null,
            },
          }
        : {
            payment_section_details: {
              inline_action: null,
              label: e,
              label_ax: null,
              logos: [],
              primary_action: null,
            },
            required_action: null,
          };
    }
    function Fe(e) {
      if (Se === 0 || typeof e != "string") return !1;
      var t;
      try {
        var n;
        t = (n = JSON.parse(e)) == null ? void 0 : n.variables;
      } catch (e) {
        return !1;
      }
      return t == null || !Object.hasOwn(t, "after") ? !1 : ((Se -= 1), !0);
    }
    function Oe(e) {
      var t;
      if (he.length === 0 || typeof e != "string") return null;
      var n;
      try {
        var a;
        n = (a = JSON.parse(e)) == null ? void 0 : a.variables;
      } catch (e) {
        return null;
      }
      var i = lt.findIndex(function (e, t) {
        var r;
        return (
          o(
            "WAWebDebugBizBroadcastProCampaignInsights",
          ).getMockBizBroadcastProCampaignId(t) ===
          String((r = n) == null ? void 0 : r.campaign_id)
        );
      });
      if (((t = n) == null ? void 0 : t.status) !== "PAUSED" || i === -1)
        return null;
      var l = o(
          "WAWebDebugBizBroadcastProCampaignInsights",
        ).getMockBizBroadcastProCampaignId(i),
        s = he.shift();
      if (s === "network_error")
        return Promise.reject(r("err")("Failed to fetch"));
      s === "stopped" && (ye.add(l), (re = dt()));
      var u = lt[i],
        c = u[0],
        d = u[2],
        m = pt(i);
      return xe({
        data: {
          update_wa_bb_pro_campaign: {
            bb_pro_can_stop: d && !m,
            bb_pro_display_status: m ? "STOPPED" : c,
            id: l,
          },
        },
      });
    }
    function Be(e) {
      return Re != null && !le && Ue(e)
        ? (ue.push(null),
          Promise.reject(
            r("err")("Unexpected create in the BB Pro duplicate fixture"),
          ))
        : !me || !qe(e)
          ? null
          : ((me = !1), Promise.reject(r("err")("Failed to fetch")));
    }
    function We(e) {
      if (typeof e != "string" || !qe(e)) return {};
      var t = JSON.parse(e).variables.start_time,
        n = typeof t == "number" ? ["SCHEDULED", "SCHEDULED", !0] : lt[0];
      return (
        ue.push(t != null ? t : null),
        (re = dt(
          new Array(ce != null ? ue.length : 1).fill(n),
          typeof t == "number"
            ? t
            : o("WAWebDebugBizBroadcastProCampaignInsights")
                .MOCK_BB_PRO_CAMPAIGN_START_TIME_S,
        )),
        {
          create_wa_bb_pro_campaign: {
            delivery_status_info: { status: n[1] },
            id: o(
              "WAWebDebugBizBroadcastProCampaignInsights",
            ).getMockBizBroadcastProCampaignId(0),
          },
        }
      );
    }
    function qe(e) {
      return le && Ue(e);
    }
    function Ue(e) {
      if (typeof e != "string") return !1;
      try {
        var t;
        return (
          ((t = JSON.parse(e).variables) == null ? void 0 : t.rate_card) != null
        );
      } catch (e) {
        return !1;
      }
    }
    function Ve(e, t) {
      return e
        ? {
            billing_info: {
              payment_section_details: {
                inline_action: null,
                label: X,
                label_ax: X,
                logos: [],
                primary_action: null,
              },
              required_action: null,
            },
            payment_account: {
              __typename: "AdsPaymentAccountRawDoNotUse",
              id: j,
            },
          }
        : { billing_info: Ae(t), payment_account: null };
    }
    function He(e) {
      if (e == null) return {};
      var t = e === "NOT_STARTED" || e === "PENDING_SUBMISSION";
      return {
        business_verification: {
          completion_time: e === "VERIFIED" ? ee : null,
          status_card: {
            cta_list: t
              ? [
                  {
                    action_parameters: {
                      business_verification_submission_config_type: null,
                      cta_is_disabled: !1,
                      stakeholder_verification_failure_reason: null,
                    },
                    cta: "OPEN_BV_WIZARD",
                    cta_label: "Start verification",
                  },
                ]
              : [],
            first_subtitle_text: null,
            icon_text: null,
          },
          submitted_time: e === "PENDING_REVIEW" ? ee : null,
          verification_status: e,
        },
        messaging_limits: {
          current_daily_limit: Y,
          is_business_verified: e === "VERIFIED",
          minimum_daily_limit: Y,
          unique_recipients_last_24h: 0,
          upgrade_requirements: [],
        },
      };
    }
    var Ge = [
        {
          id: "1234567890123470",
          name: "Spring sale",
          recipientNames: ["Ana", "Ben", "Cleo", "Dev", "Eli"],
        },
        {
          id: "1234567890123471",
          name: "VIP customers",
          recipientNames: ["Gus", "Hana", "Ivo"],
        },
        {
          id: "1234567890123472",
          name: "Newsletter",
          recipientNames: ["Jo", "Kai", "Lea", "Mo"],
        },
      ],
      ze = 1767182400,
      je = "1234567890123473";
    function Ke() {
      var e = ve;
      return e == null
        ? Ge
        : [].concat(Ge, [
            {
              id: je,
              name: "Loyal customers",
              recipientNames: Array.from({ length: e }, function (e, t) {
                return "Customer " + String(t + 1).padStart(2, "0");
              }),
            },
          ]);
    }
    function Qe() {
      return ae === "multi_audience"
        ? Ke()
        : ae === "deletable_audience"
          ? Ge.slice(0, 1)
          : ae === "audience_only" || ae === "empty"
            ? []
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    ae,
                );
              })();
    }
    function Xe(e) {
      var t = Ge[0];
      return ae !== "deletable_audience" ||
        typeof e != "string" ||
        !e.includes('"customAudienceId":"' + t.id + '"')
        ? {}
        : ((ae = "empty"),
          { delete_wa_marketing_messages_custom_audience: { success: !0 } });
    }
    function Ye(e) {
      var t,
        n,
        r = Le;
      if (
        r == null ||
        typeof e != "string" ||
        !e.includes('"custom_audience_id"')
      )
        return {};
      var o = JSON.parse(e).variables.input,
        a = Qe().find(function (e) {
          var t = e.id;
          return t === String(o == null ? void 0 : o.custom_audience_id);
        });
      if (a == null || o.name != null) return {};
      var i = new Set((t = o.phone_numbers_removed) != null ? t : []);
      return (
        r.set(
          a.id,
          [].concat(
            Je(a).filter(function (e) {
              var t = e.phone_number;
              return !i.has(t);
            }),
            ((n = o.recipients_added) != null ? n : []).map(function (e) {
              var t = e.first_name,
                n = e.last_name,
                r = e.phone;
              return {
                full_name: [t, n].filter(Boolean).join(" "),
                phone_number: r,
              };
            }),
          ),
        ),
        {
          edit_wa_marketing_messages_custom_audience: {
            custom_audience_id: a.id,
            failed_operations: [],
          },
        }
      );
    }
    function Je(e) {
      var t, n;
      return (t = (n = Le) == null ? void 0 : n.get(e.id)) != null
        ? t
        : e.recipientNames.map(function (t, n) {
            return {
              full_name: t,
              phone_number:
                "1555010" + e.id.slice(-2) + String(n).padStart(2, "0"),
            };
          });
    }
    function Ze() {
      return Qe().map(function (e) {
        return {
          node: {
            id: e.id,
            name: e.name,
            operation_status: { status_code: "NO_STATUS" },
            subscriber_size: Je(e).length,
          },
        };
      });
    }
    function et(e) {
      var t = Qe().find(function (t) {
        var n = t.id;
        return typeof e == "string" && e.includes('"audienceId":"' + n + '"');
      });
      if (t == null || typeof e != "string") return {};
      var n = Je(t),
        r = JSON.parse(e).variables,
        o = r.after,
        a = r.first,
        i = o == null ? 0 : Number(o) + 1,
        l = a == null ? n.length : i + Number(a),
        s = l < n.length,
        u = ie > 0;
      return (
        u && (ie -= 1),
        {
          node: {
            __typename: "AdCustomAudience",
            creation_time: ze,
            id: t.id,
            name: t.name,
            operation_status: { status_code: u ? "UPDATING" : "NO_STATUS" },
            subscriber_size: n.length,
          },
          xfb_whatsapp_subscriber_list_members: {
            edges: n
              .map(function (e, t) {
                return {
                  cursor: String(t),
                  node: babelHelpers.extends(
                    { __typename: "XFBWhatsAppSubscriberListMember" },
                    e,
                  ),
                };
              })
              .slice(i, l),
            page_info: s
              ? { end_cursor: String(l - 1), has_next_page: !0 }
              : { end_cursor: null, has_next_page: !1 },
          },
        }
      );
    }
    function tt(e) {
      var t = Ce;
      if (t == null || typeof e != "string") return {};
      var n = o(
        "WAWebDebugBizBroadcastProCampaignInsights",
      ).getMockBizBroadcastProCampaignId(t);
      if (!e.includes('"campaignId":"' + n + '"')) return {};
      var r = lt[t],
        a = r[0],
        i = r[1],
        l = r[2],
        s = pt(t);
      return {
        node: {
          __typename: "XFBWhatsAppBusinessMMLiteCampaign",
          bb_pro_can_stop: l && !s,
          bb_pro_display_status: s ? "STOPPED" : a,
          broadcast_insights: { ads_delivered: null },
          delivery_status_info: { status: i },
          id: n,
        },
      };
    }
    function nt(e) {
      if (typeof e != "string") return null;
      for (var t of be) {
        var n = t[0],
          r = t[1];
        if (e.includes('"campaignId":"' + n + '"')) return r;
      }
      return null;
    }
    function rt(e) {
      return nt(e) === "request_failed"
        ? Promise.resolve(
            new Response(JSON.stringify({ error: ut }), { status: ct }),
          )
        : null;
    }
    function ot(e) {
      return nt(e) === "campaign_missing" ? { node: null } : {};
    }
    function at() {
      (O(),
        te == null || te(),
        (te = null),
        (pe = null),
        (_e = null),
        (fe = !1),
        (ge = !1),
        (he = []),
        (ye = new Set()),
        (oe = []),
        (le = !1),
        (se = null),
        (Ce = null),
        (ie = 0),
        (ue = []),
        L(),
        (be = new Map()),
        (ve = null),
        (Se = 0),
        (Re = null),
        (Le = null),
        o(
          "WAWebDebugBizBroadcastProCampaignIssues",
        ).clearMockBizBroadcastProCampaignIssues());
    }
    ((at.doc = "Restore GraphQL responses after a BB Pro audience E2E mock"),
      (at.paramsToExecute = []));
    var it = 1440 * 60,
      lt = [
        ["IN_REVIEW", "IN_REVIEW", !0],
        ["ACTIVE", "ACTIVE", !0],
        ["COMPLETED", "COMPLETED", !1],
        ["NOT_APPROVED", "REJECTED", !1],
      ],
      st = "BBPROCARD",
      ut = { code: 2, message: "Service temporarily unavailable" },
      ct = 500;
    function dt(e, t, n) {
      return (
        e === void 0 && (e = lt),
        t === void 0 &&
          (t = o(
            "WAWebDebugBizBroadcastProCampaignInsights",
          ).MOCK_BB_PRO_CAMPAIGN_START_TIME_S),
        n === void 0 && (n = 0),
        e.map(function (e, r) {
          var a = e[0],
            i = e[1],
            l = e[2],
            s = n + r;
          return {
            cursor: String(s),
            node: {
              __typename: "XFBWhatsAppBusinessMMLiteCampaign",
              bb_pro_can_stop: l && !pt(s),
              bb_pro_display_status: pt(s) ? "STOPPED" : a,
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
                start_time: t,
                template: null,
              },
              campaign_name: "Campaign " + String(s + 1),
              delivery_status_info: { extra_data: null, status: i },
              id: o(
                "WAWebDebugBizBroadcastProCampaignInsights",
              ).getMockBizBroadcastProCampaignId(s),
            },
          };
        })
      );
    }
    function mt(e, t) {
      return dt(
        Array.from({ length: e + t }, function () {
          return ["COMPLETED", "COMPLETED", !1];
        }),
      ).slice(e);
    }
    function pt(e) {
      return ye.has(
        o(
          "WAWebDebugBizBroadcastProCampaignInsights",
        ).getMockBizBroadcastProCampaignId(e),
      );
    }
    async function _t() {
      var e = await o("WAWebBroadcastListAction").createBroadcastListAction({
        broadcastListName: H,
        contacts: [],
        customAudienceFbid: V,
      });
      return (
        await o("WAWebDebugBizBroadcastChatUtils").whenBroadcastChatVisible(e),
        e
      );
    }
    ((_t.doc =
      "Create the local chat of the mocked BB Pro audience, no UI (E2E)"),
      (_t.paramsToExecute = []));
    async function ft(e, t, n, a) {
      a === void 0 && (a = "home_status");
      var i = o("WAWebDebugBizBroadcastChatUtils").getActiveBroadcastJid(),
        l = o(
          "WAWebDebugBizBroadcastProCampaignInsights",
        ).getMockBizBroadcastProCampaignId(e);
      (a === "home_status" ? (Ce = e) : be.set(l, a),
        await r("WAWebBizBroadcastProLocalCampaignCardAction")({
          broadcastJid: i,
          campaignId: l,
          campaignMessageData: {
            attachmentData: null,
            buttonData: { displayText: n, type: "quick_reply" },
            message: t,
          },
          campaignTimestamp: o("WATimeUtils").unixTime(),
          messageId: "" + st + l,
        }));
    }
    ft.doc =
      "Seed the active Pro chat with a mocked campaign card with a quick reply (E2E)";
    function gt(e, t) {
      return o(
        "WAWebBizBroadcastProUpdateCampaignAction",
      ).rescheduleBizBroadcastProCampaign(e, t);
    }
    gt.doc =
      "Reschedule a BB Pro campaign: new start (epoch s); stop auto-set to +5d";
    var ht = {
      clearBizBroadcastProMockAdAccountToken: O,
      createBizBroadcastProMockAudienceChat: _t,
      createBizBroadcastProMockCampaignCardForActiveChat: ft,
      setupBizBroadcastProThreadDuplicate: g,
      failNextBizBroadcastProCampaignCreate: R,
      failNextBizBroadcastProCampaignIssuesRead: o(
        "WAWebDebugBizBroadcastProCampaignIssues",
      ).failNextBizBroadcastProCampaignIssuesRead,
      getBizBroadcastProCampaignCreateStartTimes: b,
      getBizBroadcastProCampaignIssuesBillingLaunches: o(
        "WAWebDebugBizBroadcastProCampaignIssues",
      ).getBizBroadcastProCampaignIssuesBillingLaunches,
      holdBizBroadcastProCampaignCreates: v,
      mockBizBroadcastProAudienceGraphQLResponses: Ee,
      releaseBizBroadcastProCampaignCreates: S,
      rescheduleBizBroadcastProCampaign: gt,
      restoreBizBroadcastProAudienceGraphQLResponses: at,
      seedBizBroadcastProMockAdAccountToken: F,
      setBizBroadcastProFirstTimeSetup: s,
      setBizBroadcastProNuxEligible: e,
      setBizBroadcastProOnboarded: u,
      setupBizBroadcastProAdCreditsHome: P,
      setupBizBroadcastProAudienceOnlyHome: E,
      setupBizBroadcastProCampaignIssuesHome: w,
      setupBizBroadcastProCampaignsHome: d,
      setupBizBroadcastProCampaignsHomeFailingOnce: A,
      setupBizBroadcastProDeletableAudienceHome: x,
      setupBizBroadcastProDeliveryIssuesHome: M,
      setupBizBroadcastProEditableAudienceHome: D,
      setupBizBroadcastProEmptyHome: c,
      setupBizBroadcastProFundedAccount: C,
      setupBizBroadcastProInsightsHome: _,
      setupBizBroadcastProLifecycleInsightsHome: y,
      setupBizBroadcastProMediaCampaignHome: h,
      setupBizBroadcastProMultiAudienceHome: k,
      setupBizBroadcastProPagedAudienceHome: I,
      setupBizBroadcastProPagedCampaignsHome: f,
      setupBizBroadcastProProcessingAudienceHome: T,
      setupBizBroadcastProStopAvailabilityHome: m,
      setupBizBroadcastProSubscribedRecipientsHome: N,
      setupBizBroadcastProVerificationHome: $,
    };
    l.default = ht;
  },
  98,
);
