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
      (u(), Ee("empty"));
    }
    ((c.doc =
      "Set up an onboarded BB Pro account with no campaigns or audiences (E2E)"),
      (c.paramsToExecute = []));
    function d(e) {
      (e === void 0 && (e = []),
        p(e, function () {
          return ut();
        }));
    }
    ((d.doc =
      "Set up an onboarded BB Pro account with in review, active, completed and not approved campaigns (E2E)"),
      (d.paramsToExecute = []));
    function m() {
      p([], function () {
        var e = ut();
        return [].concat(
          e,
          ut(
            [["SCHEDULED", "SCHEDULED", !1]],
            o("WATimeUtils").unixTime() + ot,
            e.length,
          ),
          ut(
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
      (u(), (ge = [].concat(e)), (he = new Set()), Ee("empty", t()));
    }
    function _() {
      (u(),
        Ee("empty", [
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
        Ee(
          "empty",
          ct(0, e),
          Array.from({ length: n }, function (n, r) {
            return ct(e + r * t, t);
          }),
        ));
    }
    f.doc =
      "Set up an onboarded BB Pro account with consecutive pages of completed campaigns (E2E)";
    function g(e, t, n, a) {
      n === void 0 && (n = !1);
      var i = a === void 0 ? {} : a,
        l = i.includeComparisonCampaign,
        s = l === void 0 ? !1 : l;
      if (n && s)
        throw r("err")(
          "The Duplicate and comparison campaign fixtures are separate",
        );
      var c = babelHelpers.extends(
        {},
        o(
          "WAWebDebugBizBroadcastProCampaignInsights",
        ).getMockBizBroadcastProMediaCampaignInsights(
          e,
          new URL(t, self.location.origin).href,
        ),
        n
          ? {
              bid_amount_long: o("WAWebDebugBizBroadcastProCampaignInsights")
                .MOCK_BB_PRO_DUPLICATE_SOURCE_BID_CPM,
            }
          : {},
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
      (Ee("empty", d), (Se = n ? c : null));
    }
    g.doc =
      "Set up a completed media campaign, optionally after a distinct active campaign, and optionally serve the media campaign as a Duplicate source (E2E)";
    function h() {
      var e;
      u();
      var t =
        o("WATimeUtils").unixTime() -
        (e = o("WAWebDebugBizBroadcastProCampaignInsights"))
          .MOCK_BB_PRO_ACTIVE_ELAPSED_S;
      Ee("empty", [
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
    ((h.doc =
      "Set up an onboarded BB Pro account with an in review campaign and an active campaign that started an hour ago: 25 sent, 20 delivered, 10 read, 2 replies (E2E)"),
      (h.paramsToExecute = []));
    function y(e) {
      (e === void 0 && (e = null),
        u(),
        (ie = !0),
        (le = e),
        (se = []),
        (de = !1),
        R(),
        Ee("audience_only"));
    }
    ((y.doc =
      "Set up an onboarded BB Pro account with an audience and a payment method whose campaign create succeeds in review, optionally capping the max bid at the given CPM in the smallest currency unit (E2E)"),
      (y.paramsToExecute = []));
    function C() {
      return se;
    }
    C.doc = "Read start times from intercepted BB Pro campaign creates (E2E)";
    function b() {
      (ce == null || ce(),
        (ue = new Promise(function (e) {
          ce = e;
        })));
    }
    ((b.doc =
      "Hold funded BB Pro campaign create responses until released, listing one in review campaign per create request (E2E)"),
      (b.paramsToExecute = []));
    function v() {
      ce == null || ce();
    }
    ((v.doc =
      "Answer held funded BB Pro campaign creates; later creates are answered at once and each still lists a campaign until the next funded setup or restore (E2E)"),
      (v.paramsToExecute = []));
    function S() {
      de = !0;
    }
    ((S.doc =
      "Reject the next funded BB Pro campaign create like an offline fetch, listing no campaign for it; later creates succeed (E2E)"),
      (S.paramsToExecute = []));
    function R() {
      (ce == null || ce(), (ce = null), (ue = null));
    }
    function L() {
      (u(), Ee("audience_only"));
    }
    ((L.doc =
      "Set up an onboarded BB Pro account with an audience and no campaigns (E2E)"),
      (L.paramsToExecute = []));
    function E() {
      (u(), Ee("multi_audience"));
    }
    ((E.doc =
      "Set up an onboarded BB Pro account with three audiences, each with its own recipients, and no campaigns (E2E)"),
      (E.paramsToExecute = []));
    function k(e) {
      (u(), (be = e), Ee("multi_audience"));
    }
    k.doc =
      "Set up the multi-audience BB Pro home plus a Loyal customers audience with the given number of recipients, Customer 01 onwards, served one requested page at a time (E2E)";
    function I() {
      (E(), (ae = 1));
    }
    ((I.doc =
      "Set up the multi-audience BB Pro home whose first audience details read is still processing and later reads are settled (E2E)"),
      (I.paramsToExecute = []));
    function T() {
      (E(), (Re = new Map()));
    }
    ((T.doc =
      "Set up the multi-audience BB Pro home whose audience edits add and remove recipients until the next setup or restore (E2E)"),
      (T.paramsToExecute = []));
    function D() {
      (u(), Ee("deletable_audience"));
    }
    ((D.doc =
      "Set up an onboarded BB Pro account with one audience whose delete succeeds and leaves no audiences, and no campaigns (E2E)"),
      (D.paramsToExecute = []));
    function x(e) {
      (u(), (me = e), Ee("empty"));
    }
    x.doc =
      "Set up an empty onboarded BB Pro account whose Message limits show the given business verification status (E2E)";
    function $(e) {
      (u(), (pe = e), Ee("audience_only"));
    }
    $.doc =
      "Set up an onboarded BB Pro account with an audience whose ad account pays with the given ad credits balance label (E2E)";
    function P() {
      (u(), (_e = !0), Ee("empty"));
    }
    ((P.doc =
      "Set up an empty onboarded BB Pro account whose customer base has 2,100 - 2,500 subscribed recipients (E2E)"),
      (P.paramsToExecute = []));
    function N() {
      var e;
      (u(),
        Ee("empty", [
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
    ((N.doc =
      "Set up an onboarded BB Pro account with a sending limited campaign (25 sent, 20 delivered, 10 read, 2 replies) and a not sending campaign (8 sent, 4 delivered, 3 read, 1 reply), both started more than two days ago (E2E)"),
      (N.paramsToExecute = []));
    function M(e, t) {
      (t === void 0 && (t = "none"),
        u(),
        Ee("audience_only"),
        o(
          "WAWebDebugBizBroadcastProCampaignIssues",
        ).startMockBizBroadcastProCampaignIssues(e, t, {
          audienceId: U,
          audienceName: V,
          insights: o("WAWebDebugBizBroadcastProCampaignInsights")
            .MOCK_BB_PRO_NOT_SENDING_INSIGHTS,
          paymentMethodLabel: Q,
        }));
    }
    ((M.doc =
      "Set up a BB Pro campaign with a delivery issues fixture and billing (E2E)"),
      (M.paramsToExecute = ["several_issues", "none"]));
    function w() {
      (d(), (ve = 1));
    }
    ((w.doc =
      "Set up BB Pro campaigns Home whose first campaigns query fails with a network error (E2E)"),
      (w.paramsToExecute = []));
    function A() {
      if (ee == null)
        throw r("err")(
          "seedBizBroadcastProMockAdAccountToken needs a Debug.setupBizBroadcastPro*() GraphQL mock first",
        );
      O() ||
        (o("WAWebFetchAdAccountToken").setToken(
          o("WAWebCommonAdsTypes").asAdAccountToken({ bp_id: j, token: K }),
        ),
        (te = !0));
    }
    ((A.doc =
      "Seed a fake ad-account token for mocked BB Pro screens only; it persists to prefs, so never use it for real Core sends and clear it after (E2E)"),
      (A.paramsToExecute = []));
    function F() {
      var e,
        t =
          (e = o("WAWebUserPrefsCTWA").getAdAccountToken()) == null
            ? void 0
            : e.token,
        n = t === K || (t == null && te);
      ((te = !1), n && o("WAWebFetchAdAccountToken").markTokenAsInvalid());
    }
    ((F.doc =
      "Clear the fake BB Pro ad-account token, also after a reload (E2E)"),
      (F.paramsToExecute = []));
    function O() {
      var e,
        t =
          (e = o("WAWebUserPrefsCTWA").getAdAccountToken()) == null
            ? void 0
            : e.token;
      return t != null && t !== K;
    }
    var B = "1234567890123456",
      W = "1234567890123457",
      q = "1234567890123458",
      U = "1234567890123459",
      V = "Recording audience",
      H = 25,
      G = "1234567890123460",
      z = "1234567890123461",
      j = "1234567890123462",
      K = "bb-pro-mock-ad-account-token",
      Q = "Visa ending in 4242",
      X = 250,
      Y = {
        phone_number_status: { waba_display_phone_number: "+1 555-010-0199" },
      },
      J = {
        business_object_name: null,
        is_subscriber_pool_empty: !1,
        name: null,
        subscriber_pool_audience_size: { lower_bound: 2100, upper_bound: 2500 },
      },
      Z = 1767182400,
      ee = null,
      te = !1,
      ne = [],
      re = [],
      oe = "empty",
      ae = 0,
      ie = !1,
      le = null,
      se = [],
      ue = null,
      ce = null,
      de = !1,
      me = null,
      pe = null,
      _e = !1,
      fe = !1,
      ge = [],
      he = new Set(),
      ye = null,
      Ce = new Map(),
      be = null,
      ve = 0,
      Se = null,
      Re = null;
    function Le(e) {
      var t = e === void 0 ? {} : e,
        n = t.subscriberPoolEmpty,
        r = n === void 0 ? !1 : n;
      ((fe = r), Ee("empty"));
    }
    function Ee(e, t, n) {
      if (
        (t === void 0 && (t = []),
        n === void 0 && (n = []),
        (oe = e),
        (ae = 0),
        (ne = t),
        o(
          "WAWebDebugBizBroadcastProCampaignIssues",
        ).clearMockBizBroadcastProCampaignIssues(),
        (re = n),
        (Se = null),
        (Re = null),
        ee == null)
      ) {
        var a = self.fetch.bind(self),
          i = o("WAWebGraphQLConstants").generateFacebookGraphqlEndpoint();
        ee = function () {
          Reflect.set(self, "fetch", a);
        };
        var l = 0;
        Reflect.set(self, "fetch", function (e, t) {
          var n,
            s,
            u = e instanceof Request ? e.url : String(e);
          if (u !== i) return a(e, t);
          var c = t == null ? void 0 : t.body;
          if (Ae(c)) return Promise.reject(r("err")("Failed to fetch"));
          var d = (n = (s = Fe(c)) != null ? s : tt(c)) != null ? n : Oe(c);
          if (d != null) return d;
          var m = We(c) ? ue : null,
            p = "234567890123456" + String(l);
          return (
            (l += 1),
            De(
              babelHelpers.extends(
                {
                  data: babelHelpers.extends(
                    {},
                    Ie.reduce(function (e, t) {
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
    ((Le.doc = "Mock BB Pro audience GraphQL responses (E2E)"),
      (Le.paramsToExecute = []));
    var ke = "bb-pro-campaigns-next-page",
      Ie = [
        Ke,
        Qe,
        Je,
        Ne,
        dt,
        Ze,
        o("WAWebDebugBizBroadcastProCampaignIssues")
          .getMockBizBroadcastProCampaignIssuesStatus,
        nt,
        Be,
        Te,
      ];
    function Te(e) {
      var t, n;
      return {
        viewer: {
          backing_waba: babelHelpers.extends(
            {},
            Me(),
            {
              id: B,
              is_custom_param_restricted_for_first_party_paid_messaging: !1,
              name: "BB Pro test business",
              owner_business: {
                id: W,
                marketing_message_whatsapp_event_sharing_consent: null,
              },
            },
            _e ? Y : {},
            {
              wa_bb_pro_campaigns: {
                edges:
                  (t = o(
                    "WAWebDebugBizBroadcastProCampaignIssues",
                  ).getMockBizBroadcastProCampaignIssuesEdges(e)) != null
                    ? t
                    : ne,
                page_info: $e(),
              },
              wa_bb_pro_custom_audiences: {
                edges:
                  oe === "audience_only"
                    ? [
                        {
                          node: {
                            id: U,
                            name: V,
                            operation_status: { status_code: "NO_STATUS" },
                            subscriber_size: H,
                          },
                        },
                      ]
                    : Ye(),
              },
            },
          ),
        },
        xfb_whatsapp_bb_pro: babelHelpers.extends(
          {
            ad_account: babelHelpers.extends(
              { id: G },
              (n = o(
                "WAWebDebugBizBroadcastProCampaignIssues",
              ).getMockBizBroadcastProCampaignIssuesBilling()) != null
                ? n
                : qe(ie, pe),
              { currency_code_enum: "USD" },
            ),
            default_subscriber_pool: xe(),
            sending_restriction: {
              is_sending_allowed: !0,
              minimum_scheduled_send_lead_time_seconds: 3600,
              upsell_business_verification: !1,
            },
          },
          Ue(me),
        ),
      };
    }
    function De(e) {
      return Promise.resolve(
        new Response(JSON.stringify(e), {
          headers: { "Content-Type": "application/json" },
          status: 200,
        }),
      );
    }
    function xe() {
      return _e
        ? babelHelpers.extends({ id: q }, J)
        : fe
          ? { id: q, is_subscriber_pool_empty: !0 }
          : { id: q };
    }
    function $e(e) {
      e === void 0 && (e = 0);
      var t = e < re.length;
      return { end_cursor: t ? Pe(e) : null, has_next_page: t };
    }
    function Pe(e) {
      return ke + "-" + String(e);
    }
    function Ne(e) {
      if (typeof e != "string") return {};
      var t = e,
        n = re.findIndex(function (e, n) {
          return t.includes('"after":"' + Pe(n) + '"');
        }),
        r = re[n];
      return r == null
        ? {}
        : {
            node: {
              __typename: "WhatsAppBusinessAccount",
              id: B,
              wa_bb_pro_campaigns: { edges: r, page_info: $e(n + 1) },
            },
          };
    }
    function Me() {
      return le != null ? { audience_send_max_bid_amount: le } : {};
    }
    function we(e) {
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
    function Ae(e) {
      if (ve === 0 || typeof e != "string") return !1;
      var t;
      try {
        var n;
        t = (n = JSON.parse(e)) == null ? void 0 : n.variables;
      } catch (e) {
        return !1;
      }
      return t == null || !Object.hasOwn(t, "after") ? !1 : ((ve -= 1), !0);
    }
    function Fe(e) {
      var t;
      if (ge.length === 0 || typeof e != "string") return null;
      var n;
      try {
        var a;
        n = (a = JSON.parse(e)) == null ? void 0 : a.variables;
      } catch (e) {
        return null;
      }
      var i = at.findIndex(function (e, t) {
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
        s = ge.shift();
      if (s === "network_error")
        return Promise.reject(r("err")("Failed to fetch"));
      s === "stopped" && (he.add(l), (ne = ut()));
      var u = at[i],
        c = u[0],
        d = u[2],
        m = mt(i);
      return De({
        data: {
          update_wa_bb_pro_campaign: {
            bb_pro_can_stop: d && !m,
            bb_pro_display_status: m ? "STOPPED" : c,
            id: l,
          },
        },
      });
    }
    function Oe(e) {
      return !de || !We(e)
        ? null
        : ((de = !1), Promise.reject(r("err")("Failed to fetch")));
    }
    function Be(e) {
      if (typeof e != "string" || !We(e)) return {};
      var t = JSON.parse(e).variables.start_time,
        n = typeof t == "number" ? ["SCHEDULED", "SCHEDULED", !0] : at[0];
      return (
        se.push(t != null ? t : null),
        (ne = ut(
          new Array(ue != null ? se.length : 1).fill(n),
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
    function We(e) {
      if (!ie || typeof e != "string") return !1;
      try {
        var t;
        return (
          ((t = JSON.parse(e).variables) == null ? void 0 : t.rate_card) != null
        );
      } catch (e) {
        return !1;
      }
    }
    function qe(e, t) {
      return e
        ? {
            billing_info: {
              payment_section_details: {
                inline_action: null,
                label: Q,
                label_ax: Q,
                logos: [],
                primary_action: null,
              },
              required_action: null,
            },
            payment_account: {
              __typename: "AdsPaymentAccountRawDoNotUse",
              id: z,
            },
          }
        : { billing_info: we(t), payment_account: null };
    }
    function Ue(e) {
      if (e == null) return {};
      var t = e === "NOT_STARTED" || e === "PENDING_SUBMISSION";
      return {
        business_verification: {
          completion_time: e === "VERIFIED" ? Z : null,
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
          submitted_time: e === "PENDING_REVIEW" ? Z : null,
          verification_status: e,
        },
        messaging_limits: {
          current_daily_limit: X,
          is_business_verified: e === "VERIFIED",
          minimum_daily_limit: X,
          unique_recipients_last_24h: 0,
          upgrade_requirements: [],
        },
      };
    }
    var Ve = [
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
      He = 1767182400,
      Ge = "1234567890123473";
    function ze() {
      var e = be;
      return e == null
        ? Ve
        : [].concat(Ve, [
            {
              id: Ge,
              name: "Loyal customers",
              recipientNames: Array.from({ length: e }, function (e, t) {
                return "Customer " + String(t + 1).padStart(2, "0");
              }),
            },
          ]);
    }
    function je() {
      return oe === "multi_audience"
        ? ze()
        : oe === "deletable_audience"
          ? Ve.slice(0, 1)
          : oe === "audience_only" || oe === "empty"
            ? []
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    oe,
                );
              })();
    }
    function Ke(e) {
      var t = Ve[0];
      return oe !== "deletable_audience" ||
        typeof e != "string" ||
        !e.includes('"customAudienceId":"' + t.id + '"')
        ? {}
        : ((oe = "empty"),
          { delete_wa_marketing_messages_custom_audience: { success: !0 } });
    }
    function Qe(e) {
      var t,
        n,
        r = Re;
      if (
        r == null ||
        typeof e != "string" ||
        !e.includes('"custom_audience_id"')
      )
        return {};
      var o = JSON.parse(e).variables.input,
        a = je().find(function (e) {
          var t = e.id;
          return t === String(o == null ? void 0 : o.custom_audience_id);
        });
      if (a == null || o.name != null) return {};
      var i = new Set((t = o.phone_numbers_removed) != null ? t : []);
      return (
        r.set(
          a.id,
          [].concat(
            Xe(a).filter(function (e) {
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
    function Xe(e) {
      var t, n;
      return (t = (n = Re) == null ? void 0 : n.get(e.id)) != null
        ? t
        : e.recipientNames.map(function (t, n) {
            return {
              full_name: t,
              phone_number:
                "1555010" + e.id.slice(-2) + String(n).padStart(2, "0"),
            };
          });
    }
    function Ye() {
      return je().map(function (e) {
        return {
          node: {
            id: e.id,
            name: e.name,
            operation_status: { status_code: "NO_STATUS" },
            subscriber_size: Xe(e).length,
          },
        };
      });
    }
    function Je(e) {
      var t = je().find(function (t) {
        var n = t.id;
        return typeof e == "string" && e.includes('"audienceId":"' + n + '"');
      });
      if (t == null || typeof e != "string") return {};
      var n = Xe(t),
        r = JSON.parse(e).variables,
        o = r.after,
        a = r.first,
        i = o == null ? 0 : Number(o) + 1,
        l = a == null ? n.length : i + Number(a),
        s = l < n.length,
        u = ae > 0;
      return (
        u && (ae -= 1),
        {
          node: {
            __typename: "AdCustomAudience",
            creation_time: He,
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
    function Ze(e) {
      var t = ye;
      if (t == null || typeof e != "string") return {};
      var n = o(
        "WAWebDebugBizBroadcastProCampaignInsights",
      ).getMockBizBroadcastProCampaignId(t);
      if (!e.includes('"campaignId":"' + n + '"')) return {};
      var r = at[t],
        a = r[0],
        i = r[1],
        l = r[2],
        s = mt(t);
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
    function et(e) {
      if (typeof e != "string") return null;
      for (var t of Ce) {
        var n = t[0],
          r = t[1];
        if (e.includes('"campaignId":"' + n + '"')) return r;
      }
      return null;
    }
    function tt(e) {
      return et(e) === "request_failed"
        ? Promise.resolve(
            new Response(JSON.stringify({ error: lt }), { status: st }),
          )
        : null;
    }
    function nt(e) {
      return et(e) === "campaign_missing" ? { node: null } : {};
    }
    function rt() {
      (F(),
        ee == null || ee(),
        (ee = null),
        (me = null),
        (pe = null),
        (_e = !1),
        (fe = !1),
        (ge = []),
        (he = new Set()),
        (re = []),
        (ie = !1),
        (le = null),
        (ye = null),
        (ae = 0),
        (se = []),
        R(),
        (Ce = new Map()),
        (be = null),
        (ve = 0),
        (Se = null),
        (Re = null),
        o(
          "WAWebDebugBizBroadcastProCampaignIssues",
        ).clearMockBizBroadcastProCampaignIssues());
    }
    ((rt.doc = "Restore GraphQL responses after a BB Pro audience E2E mock"),
      (rt.paramsToExecute = []));
    var ot = 1440 * 60,
      at = [
        ["IN_REVIEW", "IN_REVIEW", !0],
        ["ACTIVE", "ACTIVE", !0],
        ["COMPLETED", "COMPLETED", !1],
        ["NOT_APPROVED", "REJECTED", !1],
      ],
      it = "BBPROCARD",
      lt = { code: 2, message: "Service temporarily unavailable" },
      st = 500;
    function ut(e, t, n) {
      return (
        e === void 0 && (e = at),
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
              bb_pro_can_stop: l && !mt(s),
              bb_pro_display_status: mt(s) ? "STOPPED" : a,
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
    function ct(e, t) {
      return ut(
        Array.from({ length: e + t }, function () {
          return ["COMPLETED", "COMPLETED", !1];
        }),
      ).slice(e);
    }
    function dt(e) {
      var t = Se,
        n = o(
          "WAWebDebugBizBroadcastProCampaignInsights",
        ).getMockBizBroadcastProCampaignId(0);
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
    function mt(e) {
      return he.has(
        o(
          "WAWebDebugBizBroadcastProCampaignInsights",
        ).getMockBizBroadcastProCampaignId(e),
      );
    }
    async function pt() {
      var e = await o("WAWebBroadcastListAction").createBroadcastListAction({
        broadcastListName: V,
        contacts: [],
        customAudienceFbid: U,
      });
      return (
        await o("WAWebDebugBizBroadcastChatUtils").whenBroadcastChatVisible(e),
        e
      );
    }
    ((pt.doc =
      "Create the local chat of the mocked BB Pro audience, no UI (E2E)"),
      (pt.paramsToExecute = []));
    async function _t(e, t, n, a) {
      a === void 0 && (a = "home_status");
      var i = o("WAWebDebugBizBroadcastChatUtils").getActiveBroadcastJid(),
        l = o(
          "WAWebDebugBizBroadcastProCampaignInsights",
        ).getMockBizBroadcastProCampaignId(e);
      (a === "home_status" ? (ye = e) : Ce.set(l, a),
        await r("WAWebBizBroadcastProLocalCampaignCardAction")({
          broadcastJid: i,
          campaignId: l,
          campaignMessageData: {
            attachmentData: null,
            buttonData: { displayText: n, type: "quick_reply" },
            message: t,
          },
          campaignTimestamp: o("WATimeUtils").unixTime(),
          messageId: "" + it + l,
        }));
    }
    _t.doc =
      "Seed the active Pro chat with a mocked campaign card with a quick reply (E2E)";
    function ft(e, t) {
      return o(
        "WAWebBizBroadcastProUpdateCampaignAction",
      ).rescheduleBizBroadcastProCampaign(e, t);
    }
    ft.doc =
      "Reschedule a BB Pro campaign: new start (epoch s); stop auto-set to +5d";
    var gt = {
      clearBizBroadcastProMockAdAccountToken: F,
      createBizBroadcastProMockAudienceChat: pt,
      createBizBroadcastProMockCampaignCardForActiveChat: _t,
      failNextBizBroadcastProCampaignCreate: S,
      failNextBizBroadcastProCampaignIssuesRead: o(
        "WAWebDebugBizBroadcastProCampaignIssues",
      ).failNextBizBroadcastProCampaignIssuesRead,
      getBizBroadcastProCampaignCreateStartTimes: C,
      getBizBroadcastProCampaignIssuesBillingLaunches: o(
        "WAWebDebugBizBroadcastProCampaignIssues",
      ).getBizBroadcastProCampaignIssuesBillingLaunches,
      holdBizBroadcastProCampaignCreates: b,
      mockBizBroadcastProAudienceGraphQLResponses: Le,
      releaseBizBroadcastProCampaignCreates: v,
      rescheduleBizBroadcastProCampaign: ft,
      restoreBizBroadcastProAudienceGraphQLResponses: rt,
      seedBizBroadcastProMockAdAccountToken: A,
      setBizBroadcastProFirstTimeSetup: s,
      setBizBroadcastProNuxEligible: e,
      setBizBroadcastProOnboarded: u,
      setupBizBroadcastProAdCreditsHome: $,
      setupBizBroadcastProAudienceOnlyHome: L,
      setupBizBroadcastProCampaignIssuesHome: M,
      setupBizBroadcastProCampaignsHome: d,
      setupBizBroadcastProCampaignsHomeFailingOnce: w,
      setupBizBroadcastProDeletableAudienceHome: D,
      setupBizBroadcastProDeliveryIssuesHome: N,
      setupBizBroadcastProEditableAudienceHome: T,
      setupBizBroadcastProEmptyHome: c,
      setupBizBroadcastProFundedAccount: y,
      setupBizBroadcastProInsightsHome: _,
      setupBizBroadcastProLifecycleInsightsHome: h,
      setupBizBroadcastProMediaCampaignHome: g,
      setupBizBroadcastProMultiAudienceHome: E,
      setupBizBroadcastProPagedAudienceHome: k,
      setupBizBroadcastProPagedCampaignsHome: f,
      setupBizBroadcastProProcessingAudienceHome: I,
      setupBizBroadcastProStopAvailabilityHome: m,
      setupBizBroadcastProSubscribedRecipientsHome: P,
      setupBizBroadcastProVerificationHome: x,
    };
    l.default = gt;
  },
  98,
);
