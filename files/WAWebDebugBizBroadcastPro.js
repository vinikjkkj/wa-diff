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
      (u(), Se("empty"));
    }
    ((c.doc =
      "Set up an onboarded BB Pro account with no campaigns or audiences (E2E)"),
      (c.paramsToExecute = []));
    function d(e) {
      (e === void 0 && (e = []),
        u(),
        (pe = [].concat(e)),
        (_e = new Set()),
        Se("empty", at()));
    }
    ((d.doc =
      "Set up an onboarded BB Pro account with in review, active, completed and not approved campaigns (E2E)"),
      (d.paramsToExecute = []));
    function m() {
      (u(), Se("empty", [st()]));
    }
    ((m.doc =
      "Set up an onboarded BB Pro account with one completed campaign: 25 sent, 20 delivered, 10 read, 2 replies (E2E)"),
      (m.paramsToExecute = []));
    function p(e, t) {
      (u(), Se("empty", it(0, e), it(e, t)));
    }
    p.doc =
      "Set up an onboarded BB Pro account whose completed campaigns, Campaign 1 onwards, span a first page and a next page of the given sizes (E2E)";
    function _(e, t, n) {
      n === void 0 && (n = !1);
      var r = babelHelpers.extends(
        {},
        ct(e, new URL(t, self.location.origin).href),
        n ? { bid_amount_long: ut } : {},
      );
      (u(), Se("empty", [dt(r)]), (Ce = n ? r : null));
    }
    _.doc =
      "Set up an onboarded BB Pro account with one completed campaign whose message has the given text and same-origin header image path, optionally also serving that campaign as a Duplicate source (E2E)";
    function f() {
      u();
      var e = o("WATimeUtils").unixTime() - pt;
      Se("empty", [
        ft(
          0,
          "IN_REVIEW",
          babelHelpers.extends({}, lt, {
            ads_amount_spent: null,
            ads_delivered: null,
            first_customer_reply: null,
            read: null,
            read_rate: null,
            reply_rate: null,
            sent: null,
            start_time: e,
          }),
        ),
        ft(
          1,
          "ACTIVE",
          babelHelpers.extends({}, lt, { ads_amount_spent: _t, start_time: e }),
        ),
      ]);
    }
    ((f.doc =
      "Set up an onboarded BB Pro account with an in review campaign and an active campaign that started an hour ago: 25 sent, 20 delivered, 10 read, 2 replies (E2E)"),
      (f.paramsToExecute = []));
    function g(e) {
      (e === void 0 && (e = null),
        u(),
        (re = !0),
        (oe = e),
        (ae = []),
        (se = !1),
        v(),
        Se("audience_only"));
    }
    ((g.doc =
      "Set up an onboarded BB Pro account with an audience and a payment method whose campaign create succeeds in review, optionally capping the max bid at the given CPM in the smallest currency unit (E2E)"),
      (g.paramsToExecute = []));
    function h() {
      return ae;
    }
    h.doc = "Read start times from intercepted BB Pro campaign creates (E2E)";
    function y() {
      (le == null || le(),
        (ie = new Promise(function (e) {
          le = e;
        })));
    }
    ((y.doc =
      "Hold funded BB Pro campaign create responses until released, listing one in review campaign per create request (E2E)"),
      (y.paramsToExecute = []));
    function C() {
      le == null || le();
    }
    ((C.doc =
      "Answer held funded BB Pro campaign creates; later creates are answered at once and each still lists a campaign until the next funded setup or restore (E2E)"),
      (C.paramsToExecute = []));
    function b() {
      se = !0;
    }
    ((b.doc =
      "Reject the next funded BB Pro campaign create like an offline fetch, listing no campaign for it; later creates succeed (E2E)"),
      (b.paramsToExecute = []));
    function v() {
      (le == null || le(), (le = null), (ie = null));
    }
    function S() {
      (u(), Se("audience_only"));
    }
    ((S.doc =
      "Set up an onboarded BB Pro account with an audience and no campaigns (E2E)"),
      (S.paramsToExecute = []));
    function R() {
      (u(), Se("multi_audience"));
    }
    ((R.doc =
      "Set up an onboarded BB Pro account with three audiences, each with its own recipients, and no campaigns (E2E)"),
      (R.paramsToExecute = []));
    function L(e) {
      (u(), (he = e), Se("multi_audience"));
    }
    L.doc =
      "Set up the multi-audience BB Pro home plus a Loyal customers audience with the given number of recipients, Customer 01 onwards, served one requested page at a time (E2E)";
    function E() {
      (R(), (ne = 1));
    }
    ((E.doc =
      "Set up the multi-audience BB Pro home whose first audience details read is still processing and later reads are settled (E2E)"),
      (E.paramsToExecute = []));
    function k() {
      (R(), (be = new Map()));
    }
    ((k.doc =
      "Set up the multi-audience BB Pro home whose audience edits add and remove recipients until the next setup or restore (E2E)"),
      (k.paramsToExecute = []));
    function I() {
      (u(), Se("deletable_audience"));
    }
    ((I.doc =
      "Set up an onboarded BB Pro account with one audience whose delete succeeds and leaves no audiences, and no campaigns (E2E)"),
      (I.paramsToExecute = []));
    function T(e) {
      (u(), (ue = e), Se("empty"));
    }
    T.doc =
      "Set up an empty onboarded BB Pro account whose Message limits show the given business verification status (E2E)";
    function D(e) {
      (u(), (ce = e), Se("audience_only"));
    }
    D.doc =
      "Set up an onboarded BB Pro account with an audience whose ad account pays with the given ad credits balance label (E2E)";
    function x() {
      (u(), (de = !0), Se("empty"));
    }
    ((x.doc =
      "Set up an empty onboarded BB Pro account whose customer base has 2,100 - 2,500 subscribed recipients (E2E)"),
      (x.paramsToExecute = []));
    function $() {
      (u(),
        Se("empty", [Ct(0, "SENDING_LIMITED", lt), Ct(1, "NOT_SENDING", yt)]));
    }
    (($.doc =
      "Set up an onboarded BB Pro account with a sending limited campaign (25 sent, 20 delivered, 10 read, 2 replies) and a not sending campaign (8 sent, 4 delivered, 3 read, 1 reply), both started more than two days ago (E2E)"),
      ($.paramsToExecute = []));
    function P() {
      (d(), (ye = 1));
    }
    ((P.doc =
      "Set up BB Pro campaigns Home whose first campaigns query fails with a network error (E2E)"),
      (P.paramsToExecute = []));
    function N() {
      if (Y == null)
        throw r("err")(
          "seedBizBroadcastProMockAdAccountToken needs a Debug.setupBizBroadcastPro*() GraphQL mock first",
        );
      w() ||
        (o("WAWebFetchAdAccountToken").setToken(
          o("WAWebCommonAdsTypes").asAdAccountToken({ bp_id: H, token: G }),
        ),
        (J = !0));
    }
    ((N.doc =
      "Seed a fake ad-account token for mocked BB Pro screens only; it persists to prefs, so never use it for real Core sends and clear it after (E2E)"),
      (N.paramsToExecute = []));
    function M() {
      var e,
        t =
          (e = o("WAWebUserPrefsCTWA").getAdAccountToken()) == null
            ? void 0
            : e.token,
        n = t === G || (t == null && J);
      ((J = !1), n && o("WAWebFetchAdAccountToken").markTokenAsInvalid());
    }
    ((M.doc =
      "Clear the fake BB Pro ad-account token, also after a reload (E2E)"),
      (M.paramsToExecute = []));
    function w() {
      var e,
        t =
          (e = o("WAWebUserPrefsCTWA").getAdAccountToken()) == null
            ? void 0
            : e.token;
      return t != null && t !== G;
    }
    var A = "1234567890123456",
      F = "1234567890123457",
      O = "1234567890123458",
      B = "1234567890123459",
      W = "Recording audience",
      q = 25,
      U = "1234567890123460",
      V = "1234567890123461",
      H = "1234567890123462",
      G = "bb-pro-mock-ad-account-token",
      z = "Visa ending in 4242",
      j = 250,
      K = {
        phone_number_status: { waba_display_phone_number: "+1 555-010-0199" },
      },
      Q = {
        business_object_name: null,
        is_subscriber_pool_empty: !1,
        name: null,
        subscriber_pool_audience_size: { lower_bound: 2100, upper_bound: 2500 },
      },
      X = 1767182400,
      Y = null,
      J = !1,
      Z = [],
      ee = null,
      te = "empty",
      ne = 0,
      re = !1,
      oe = null,
      ae = [],
      ie = null,
      le = null,
      se = !1,
      ue = null,
      ce = null,
      de = !1,
      me = !1,
      pe = [],
      _e = new Set(),
      fe = null,
      ge = new Map(),
      he = null,
      ye = 0,
      Ce = null,
      be = null;
    function ve(e) {
      var t = e === void 0 ? {} : e,
        n = t.subscriberPoolEmpty,
        r = n === void 0 ? !1 : n;
      ((me = r), Se("empty"));
    }
    function Se(e, t, n) {
      if (
        (t === void 0 && (t = []),
        n === void 0 && (n = null),
        (te = e),
        (ne = 0),
        (Z = t),
        (ee = n),
        (Ce = null),
        (be = null),
        Y == null)
      ) {
        var a = self.fetch.bind(self),
          i = o("WAWebGraphQLConstants").generateFacebookGraphqlEndpoint();
        Y = function () {
          Reflect.set(self, "fetch", a);
        };
        var l = 0;
        Reflect.set(self, "fetch", function (e, t) {
          var n,
            o,
            s = e instanceof Request ? e.url : String(e);
          if (s !== i) return a(e, t);
          var u = t == null ? void 0 : t.body;
          if (Pe(u)) return Promise.reject(r("err")("Failed to fetch"));
          var c = (n = (o = Ne(u)) != null ? o : Ye(u)) != null ? n : Me(u);
          if (c != null) return c;
          var d = Ae(u) ? ie : null,
            m = "234567890123456" + String(l);
          return (
            (l += 1),
            ke({
              data: babelHelpers.extends(
                {},
                Le.reduce(function (e, t) {
                  return babelHelpers.extends({}, e, t(u));
                }, {}),
                {
                  create_wa_marketing_messages_custom_audience: {
                    custom_audience_id: m,
                  },
                },
              ),
            }).then(function (e) {
              var t;
              return (t =
                d == null
                  ? void 0
                  : d.then(function () {
                      return e;
                    })) != null
                ? t
                : e;
            })
          );
        });
      }
    }
    ((ve.doc = "Mock BB Pro audience GraphQL responses (E2E)"),
      (ve.paramsToExecute = []));
    var Re = "bb-pro-campaigns-next-page",
      Le = [He, Ge, Ke, De, mt, Qe, Je, we, Ee];
    function Ee() {
      return {
        viewer: {
          backing_waba: babelHelpers.extends(
            {},
            xe(),
            {
              id: A,
              is_custom_param_restricted_for_first_party_paid_messaging: !1,
              name: "BB Pro test business",
              owner_business: {
                id: F,
                marketing_message_whatsapp_event_sharing_consent: null,
              },
            },
            de ? K : {},
            {
              wa_bb_pro_campaigns: { edges: Z, page_info: Te() },
              wa_bb_pro_custom_audiences: {
                edges:
                  te === "audience_only"
                    ? [
                        {
                          node: {
                            id: B,
                            name: W,
                            operation_status: { status_code: "NO_STATUS" },
                            subscriber_size: q,
                          },
                        },
                      ]
                    : je(),
              },
            },
          ),
        },
        xfb_whatsapp_bb_pro: babelHelpers.extends(
          {
            ad_account: babelHelpers.extends({ id: U }, Fe(re, ce), {
              currency_code_enum: "USD",
            }),
            default_subscriber_pool: Ie(),
            sending_restriction: {
              is_sending_allowed: !0,
              minimum_scheduled_send_lead_time_seconds: 3600,
              upsell_business_verification: !1,
            },
          },
          Oe(ue),
        ),
      };
    }
    function ke(e) {
      return Promise.resolve(
        new Response(JSON.stringify(e), {
          headers: { "Content-Type": "application/json" },
          status: 200,
        }),
      );
    }
    function Ie() {
      return de
        ? babelHelpers.extends({ id: O }, Q)
        : me
          ? { id: O, is_subscriber_pool_empty: !0 }
          : { id: O };
    }
    function Te() {
      return ee != null
        ? { end_cursor: Re, has_next_page: !0 }
        : { end_cursor: null, has_next_page: !1 };
    }
    function De(e) {
      return ee == null ||
        typeof e != "string" ||
        !e.includes('"after":"' + Re + '"')
        ? {}
        : {
            node: {
              __typename: "WhatsAppBusinessAccount",
              id: A,
              wa_bb_pro_campaigns: {
                edges: ee,
                page_info: { end_cursor: null, has_next_page: !1 },
              },
            },
          };
    }
    function xe() {
      return oe != null ? { audience_send_max_bid_amount: oe } : {};
    }
    function $e(e) {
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
    function Pe(e) {
      if (ye === 0 || typeof e != "string") return !1;
      var t;
      try {
        var n;
        t = (n = JSON.parse(e)) == null ? void 0 : n.variables;
      } catch (e) {
        return !1;
      }
      return t == null || !Object.hasOwn(t, "after") ? !1 : ((ye -= 1), !0);
    }
    function Ne(e) {
      var t;
      if (pe.length === 0 || typeof e != "string") return null;
      var n;
      try {
        var o;
        n = (o = JSON.parse(e)) == null ? void 0 : o.variables;
      } catch (e) {
        return null;
      }
      var a = et.findIndex(function (e, t) {
        var r;
        return ht(t) === String((r = n) == null ? void 0 : r.campaign_id);
      });
      if (((t = n) == null ? void 0 : t.status) !== "PAUSED" || a === -1)
        return null;
      var i = ht(a),
        l = pe.shift();
      if (l === "network_error")
        return Promise.reject(r("err")("Failed to fetch"));
      l === "stopped" && (_e.add(i), (Z = at()));
      var s = et[a],
        u = s[0],
        c = s[2],
        d = gt(a);
      return ke({
        data: {
          update_wa_bb_pro_campaign: {
            bb_pro_can_stop: c && !d,
            bb_pro_display_status: d ? "STOPPED" : u,
            id: i,
          },
        },
      });
    }
    function Me(e) {
      return !se || !Ae(e)
        ? null
        : ((se = !1), Promise.reject(r("err")("Failed to fetch")));
    }
    function we(e) {
      if (typeof e != "string" || !Ae(e)) return {};
      var t = JSON.parse(e).variables.start_time,
        n = typeof t == "number" ? ["SCHEDULED", "SCHEDULED", !0] : et[0];
      return (
        ae.push(t != null ? t : null),
        (Z = at(
          new Array(ie != null ? ae.length : 1).fill(n),
          typeof t == "number" ? t : tt,
        )),
        {
          create_wa_bb_pro_campaign: {
            delivery_status_info: { status: n[1] },
            id: ht(0),
          },
        }
      );
    }
    function Ae(e) {
      if (!re || typeof e != "string") return !1;
      try {
        var t;
        return (
          ((t = JSON.parse(e).variables) == null ? void 0 : t.rate_card) != null
        );
      } catch (e) {
        return !1;
      }
    }
    function Fe(e, t) {
      return e
        ? {
            billing_info: {
              payment_section_details: {
                inline_action: null,
                label: z,
                label_ax: z,
                logos: [],
                primary_action: null,
              },
              required_action: null,
            },
            payment_account: {
              __typename: "AdsPaymentAccountRawDoNotUse",
              id: V,
            },
          }
        : { billing_info: $e(t), payment_account: null };
    }
    function Oe(e) {
      if (e == null) return {};
      var t = e === "NOT_STARTED" || e === "PENDING_SUBMISSION";
      return {
        business_verification: {
          completion_time: e === "VERIFIED" ? X : null,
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
          submitted_time: e === "PENDING_REVIEW" ? X : null,
          verification_status: e,
        },
        messaging_limits: {
          current_daily_limit: j,
          is_business_verified: e === "VERIFIED",
          minimum_daily_limit: j,
          unique_recipients_last_24h: 0,
          upgrade_requirements: [],
        },
      };
    }
    var Be = [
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
      We = 1767182400,
      qe = "1234567890123473";
    function Ue() {
      var e = he;
      return e == null
        ? Be
        : [].concat(Be, [
            {
              id: qe,
              name: "Loyal customers",
              recipientNames: Array.from({ length: e }, function (e, t) {
                return "Customer " + String(t + 1).padStart(2, "0");
              }),
            },
          ]);
    }
    function Ve() {
      return te === "multi_audience"
        ? Ue()
        : te === "deletable_audience"
          ? Be.slice(0, 1)
          : te === "audience_only" || te === "empty"
            ? []
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    te,
                );
              })();
    }
    function He(e) {
      var t = Be[0];
      return te !== "deletable_audience" ||
        typeof e != "string" ||
        !e.includes('"customAudienceId":"' + t.id + '"')
        ? {}
        : ((te = "empty"),
          { delete_wa_marketing_messages_custom_audience: { success: !0 } });
    }
    function Ge(e) {
      var t,
        n,
        r = be;
      if (
        r == null ||
        typeof e != "string" ||
        !e.includes('"custom_audience_id"')
      )
        return {};
      var o = JSON.parse(e).variables.input,
        a = Ve().find(function (e) {
          var t = e.id;
          return t === String(o == null ? void 0 : o.custom_audience_id);
        });
      if (a == null || o.name != null) return {};
      var i = new Set((t = o.phone_numbers_removed) != null ? t : []);
      return (
        r.set(
          a.id,
          [].concat(
            ze(a).filter(function (e) {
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
    function ze(e) {
      var t, n;
      return (t = (n = be) == null ? void 0 : n.get(e.id)) != null
        ? t
        : e.recipientNames.map(function (t, n) {
            return {
              full_name: t,
              phone_number:
                "1555010" + e.id.slice(-2) + String(n).padStart(2, "0"),
            };
          });
    }
    function je() {
      return Ve().map(function (e) {
        return {
          node: {
            id: e.id,
            name: e.name,
            operation_status: { status_code: "NO_STATUS" },
            subscriber_size: ze(e).length,
          },
        };
      });
    }
    function Ke(e) {
      var t = Ve().find(function (t) {
        var n = t.id;
        return typeof e == "string" && e.includes('"audienceId":"' + n + '"');
      });
      if (t == null || typeof e != "string") return {};
      var n = ze(t),
        r = JSON.parse(e).variables,
        o = r.after,
        a = r.first,
        i = o == null ? 0 : Number(o) + 1,
        l = a == null ? n.length : i + Number(a),
        s = l < n.length,
        u = ne > 0;
      return (
        u && (ne -= 1),
        {
          node: {
            __typename: "AdCustomAudience",
            creation_time: We,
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
    function Qe(e) {
      var t = fe;
      if (t == null || typeof e != "string") return {};
      var n = ht(t);
      if (!e.includes('"campaignId":"' + n + '"')) return {};
      var r = et[t],
        o = r[0],
        a = r[1],
        i = r[2],
        l = gt(t);
      return {
        node: {
          __typename: "XFBWhatsAppBusinessMMLiteCampaign",
          bb_pro_can_stop: i && !l,
          bb_pro_display_status: l ? "STOPPED" : o,
          broadcast_insights: { ads_delivered: null },
          delivery_status_info: { status: a },
          id: n,
        },
      };
    }
    function Xe(e) {
      if (typeof e != "string") return null;
      for (var t of ge) {
        var n = t[0],
          r = t[1];
        if (e.includes('"campaignId":"' + n + '"')) return r;
      }
      return null;
    }
    function Ye(e) {
      return Xe(e) === "request_failed"
        ? Promise.resolve(
            new Response(JSON.stringify({ error: rt }), { status: ot }),
          )
        : null;
    }
    function Je(e) {
      return Xe(e) === "campaign_missing" ? { node: null } : {};
    }
    function Ze() {
      (M(),
        Y == null || Y(),
        (Y = null),
        (ue = null),
        (ce = null),
        (de = !1),
        (me = !1),
        (pe = []),
        (_e = new Set()),
        (ee = null),
        (re = !1),
        (oe = null),
        (fe = null),
        (ne = 0),
        (ae = []),
        v(),
        (ge = new Map()),
        (he = null),
        (ye = 0),
        (Ce = null),
        (be = null));
    }
    ((Ze.doc = "Restore GraphQL responses after a BB Pro audience E2E mock"),
      (Ze.paramsToExecute = []));
    var et = [
        ["IN_REVIEW", "IN_REVIEW", !0],
        ["ACTIVE", "ACTIVE", !0],
        ["COMPLETED", "COMPLETED", !1],
        ["NOT_APPROVED", "REJECTED", !1],
      ],
      tt = 1767182400,
      nt = "BBPROCARD",
      rt = { code: 2, message: "Service temporarily unavailable" },
      ot = 500;
    function at(e, t) {
      return (
        e === void 0 && (e = et),
        t === void 0 && (t = tt),
        e.map(function (e, n) {
          var r = e[0],
            o = e[1],
            a = e[2];
          return {
            cursor: String(n),
            node: {
              __typename: "XFBWhatsAppBusinessMMLiteCampaign",
              bb_pro_can_stop: a && !gt(n),
              bb_pro_display_status: gt(n) ? "STOPPED" : r,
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
              campaign_name: "Campaign " + String(n + 1),
              delivery_status_info: { extra_data: null, status: o },
              id: ht(n),
            },
          };
        })
      );
    }
    function it(e, t) {
      return at(
        Array.from({ length: e + t }, function () {
          return ["COMPLETED", "COMPLETED", !1];
        }),
      ).slice(e);
    }
    var lt = {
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
      start_time: tt,
      template: null,
    };
    function st() {
      return {
        cursor: "0",
        node: {
          __typename: "XFBWhatsAppBusinessMMLiteCampaign",
          bb_pro_can_stop: !1,
          bb_pro_display_status: "COMPLETED",
          broadcast_insights: lt,
          campaign_name: "Insights campaign",
          delivery_status_info: { extra_data: null, status: "COMPLETED" },
          id: "345678901234570",
        },
      };
    }
    var ut = 7500;
    function ct(e, t) {
      return babelHelpers.extends({}, lt, {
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
    function dt(e) {
      return {
        cursor: "0",
        node: {
          __typename: "XFBWhatsAppBusinessMMLiteCampaign",
          bb_pro_can_stop: !1,
          bb_pro_display_status: "COMPLETED",
          broadcast_insights: e,
          campaign_name: "Media campaign",
          delivery_status_info: { extra_data: null, status: "COMPLETED" },
          id: ht(0),
        },
      };
    }
    function mt(e) {
      var t = Ce,
        n = ht(0);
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
    var pt = 3600,
      _t = 0.5;
    function ft(e, t, n) {
      return {
        cursor: String(e),
        node: {
          __typename: "XFBWhatsAppBusinessMMLiteCampaign",
          bb_pro_can_stop: !0,
          bb_pro_display_status: t,
          broadcast_insights: n,
          campaign_name: "Campaign " + String(e + 1),
          delivery_status_info: { extra_data: null, status: t },
          id: ht(e),
        },
      };
    }
    function gt(e) {
      return _e.has(ht(e));
    }
    function ht(e) {
      return "34567890123456" + String(e);
    }
    var yt = babelHelpers.extends({}, lt, {
      ads_amount_spent: 0.4,
      ads_delivered: { count: 4 },
      first_customer_reply: { count: 1 },
      read: { count: 3 },
      read_rate: 75,
      reply_rate: 25,
      sent: { count: 8 },
    });
    function Ct(e, t, n) {
      return {
        cursor: String(e),
        node: {
          __typename: "XFBWhatsAppBusinessMMLiteCampaign",
          bb_pro_can_stop: !1,
          bb_pro_display_status: t,
          broadcast_insights: n,
          campaign_name: "Campaign " + String(e + 1),
          delivery_status_info: { extra_data: null, status: "ACTIVE" },
          id: ht(e),
        },
      };
    }
    async function bt() {
      var e = await o("WAWebBroadcastListAction").createBroadcastListAction({
        broadcastListName: W,
        contacts: [],
        customAudienceFbid: B,
      });
      return (
        await o("WAWebDebugBizBroadcastChatUtils").whenBroadcastChatVisible(e),
        e
      );
    }
    ((bt.doc =
      "Create the local chat of the mocked BB Pro audience, no UI (E2E)"),
      (bt.paramsToExecute = []));
    async function vt(e, t, n, a) {
      a === void 0 && (a = "home_status");
      var i = o("WAWebDebugBizBroadcastChatUtils").getActiveBroadcastJid(),
        l = ht(e);
      (a === "home_status" ? (fe = e) : ge.set(l, a),
        await r("WAWebBizBroadcastProLocalCampaignCardAction")({
          broadcastJid: i,
          campaignId: l,
          campaignMessageData: {
            attachmentData: null,
            buttonData: { displayText: n, type: "quick_reply" },
            message: t,
          },
          campaignTimestamp: o("WATimeUtils").unixTime(),
          messageId: "" + nt + l,
        }));
    }
    vt.doc =
      "Seed the active Pro chat with a mocked campaign card with a quick reply (E2E)";
    function St(e, t) {
      return o(
        "WAWebBizBroadcastProUpdateCampaignAction",
      ).rescheduleBizBroadcastProCampaign(e, t);
    }
    St.doc =
      "Reschedule a BB Pro campaign: new start (epoch s); stop auto-set to +5d";
    var Rt = {
      clearBizBroadcastProMockAdAccountToken: M,
      createBizBroadcastProMockAudienceChat: bt,
      createBizBroadcastProMockCampaignCardForActiveChat: vt,
      failNextBizBroadcastProCampaignCreate: b,
      getBizBroadcastProCampaignCreateStartTimes: h,
      holdBizBroadcastProCampaignCreates: y,
      mockBizBroadcastProAudienceGraphQLResponses: ve,
      releaseBizBroadcastProCampaignCreates: C,
      rescheduleBizBroadcastProCampaign: St,
      restoreBizBroadcastProAudienceGraphQLResponses: Ze,
      seedBizBroadcastProMockAdAccountToken: N,
      setBizBroadcastProFirstTimeSetup: s,
      setBizBroadcastProNuxEligible: e,
      setBizBroadcastProOnboarded: u,
      setupBizBroadcastProAdCreditsHome: D,
      setupBizBroadcastProAudienceOnlyHome: S,
      setupBizBroadcastProCampaignsHome: d,
      setupBizBroadcastProCampaignsHomeFailingOnce: P,
      setupBizBroadcastProDeletableAudienceHome: I,
      setupBizBroadcastProDeliveryIssuesHome: $,
      setupBizBroadcastProEditableAudienceHome: k,
      setupBizBroadcastProEmptyHome: c,
      setupBizBroadcastProFundedAccount: g,
      setupBizBroadcastProInsightsHome: m,
      setupBizBroadcastProLifecycleInsightsHome: f,
      setupBizBroadcastProMediaCampaignHome: _,
      setupBizBroadcastProMultiAudienceHome: R,
      setupBizBroadcastProPagedAudienceHome: L,
      setupBizBroadcastProPagedCampaignsHome: p,
      setupBizBroadcastProProcessingAudienceHome: E,
      setupBizBroadcastProSubscribedRecipientsHome: x,
      setupBizBroadcastProVerificationHome: T,
    };
    l.default = Rt;
  },
  98,
);
