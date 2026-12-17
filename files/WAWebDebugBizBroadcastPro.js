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
      (u(), Le("empty"));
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
            o("WATimeUtils").unixTime() + rt,
            e.length,
          ),
          ut(
            [
              ["SCHEDULED", "PROCESSING", !1],
              ["STOPPED", "OFF", !1],
            ],
            at,
            e.length + 1,
          ),
        );
      });
    }
    ((m.doc =
      "Add separate scheduled, processing and already-stopped campaigns to the Stop availability fixture (E2E)"),
      (m.paramsToExecute = []));
    function p(e, t) {
      (u(), (fe = [].concat(e)), (ge = new Set()), Le("empty", t()));
    }
    function _() {
      (u(), Le("empty", [mt()]));
    }
    ((_.doc =
      "Set up an onboarded BB Pro account with one completed campaign: 25 sent, 20 delivered, 10 read, 2 replies (E2E)"),
      (_.paramsToExecute = []));
    function f(e, t, n) {
      (n === void 0 && (n = 1),
        u(),
        Le(
          "empty",
          ct(0, e),
          Array.from({ length: n }, function (n, r) {
            return ct(e + r * t, t);
          }),
        ));
    }
    f.doc =
      "Set up an onboarded BB Pro account with consecutive pages of completed campaigns (E2E)";
    function g(e, t, n) {
      n === void 0 && (n = !1);
      var r = babelHelpers.extends(
        {},
        _t(e, new URL(t, self.location.origin).href),
        n ? { bid_amount_long: pt } : {},
      );
      (u(), Le("empty", [ft(r)]), (ve = n ? r : null));
    }
    g.doc =
      "Set up an onboarded BB Pro account with one completed campaign whose message has the given text and same-origin header image path, optionally also serving that campaign as a Duplicate source (E2E)";
    function h() {
      u();
      var e = o("WATimeUtils").unixTime() - ht;
      Le("empty", [
        Ct(
          0,
          "IN_REVIEW",
          babelHelpers.extends({}, dt, {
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
        Ct(
          1,
          "ACTIVE",
          babelHelpers.extends({}, dt, { ads_amount_spent: yt, start_time: e }),
        ),
      ]);
    }
    ((h.doc =
      "Set up an onboarded BB Pro account with an in review campaign and an active campaign that started an hour ago: 25 sent, 20 delivered, 10 read, 2 replies (E2E)"),
      (h.paramsToExecute = []));
    function y(e) {
      (e === void 0 && (e = null),
        u(),
        (ae = !0),
        (ie = e),
        (le = []),
        (ce = !1),
        R(),
        Le("audience_only"));
    }
    ((y.doc =
      "Set up an onboarded BB Pro account with an audience and a payment method whose campaign create succeeds in review, optionally capping the max bid at the given CPM in the smallest currency unit (E2E)"),
      (y.paramsToExecute = []));
    function C() {
      return le;
    }
    C.doc = "Read start times from intercepted BB Pro campaign creates (E2E)";
    function b() {
      (ue == null || ue(),
        (se = new Promise(function (e) {
          ue = e;
        })));
    }
    ((b.doc =
      "Hold funded BB Pro campaign create responses until released, listing one in review campaign per create request (E2E)"),
      (b.paramsToExecute = []));
    function v() {
      ue == null || ue();
    }
    ((v.doc =
      "Answer held funded BB Pro campaign creates; later creates are answered at once and each still lists a campaign until the next funded setup or restore (E2E)"),
      (v.paramsToExecute = []));
    function S() {
      ce = !0;
    }
    ((S.doc =
      "Reject the next funded BB Pro campaign create like an offline fetch, listing no campaign for it; later creates succeed (E2E)"),
      (S.paramsToExecute = []));
    function R() {
      (ue == null || ue(), (ue = null), (se = null));
    }
    function L() {
      (u(), Le("audience_only"));
    }
    ((L.doc =
      "Set up an onboarded BB Pro account with an audience and no campaigns (E2E)"),
      (L.paramsToExecute = []));
    function E() {
      (u(), Le("multi_audience"));
    }
    ((E.doc =
      "Set up an onboarded BB Pro account with three audiences, each with its own recipients, and no campaigns (E2E)"),
      (E.paramsToExecute = []));
    function k(e) {
      (u(), (Ce = e), Le("multi_audience"));
    }
    k.doc =
      "Set up the multi-audience BB Pro home plus a Loyal customers audience with the given number of recipients, Customer 01 onwards, served one requested page at a time (E2E)";
    function I() {
      (E(), (oe = 1));
    }
    ((I.doc =
      "Set up the multi-audience BB Pro home whose first audience details read is still processing and later reads are settled (E2E)"),
      (I.paramsToExecute = []));
    function T() {
      (E(), (Se = new Map()));
    }
    ((T.doc =
      "Set up the multi-audience BB Pro home whose audience edits add and remove recipients until the next setup or restore (E2E)"),
      (T.paramsToExecute = []));
    function D() {
      (u(), Le("deletable_audience"));
    }
    ((D.doc =
      "Set up an onboarded BB Pro account with one audience whose delete succeeds and leaves no audiences, and no campaigns (E2E)"),
      (D.paramsToExecute = []));
    function x(e) {
      (u(), (de = e), Le("empty"));
    }
    x.doc =
      "Set up an empty onboarded BB Pro account whose Message limits show the given business verification status (E2E)";
    function $(e) {
      (u(), (me = e), Le("audience_only"));
    }
    $.doc =
      "Set up an onboarded BB Pro account with an audience whose ad account pays with the given ad credits balance label (E2E)";
    function P() {
      (u(), (pe = !0), Le("empty"));
    }
    ((P.doc =
      "Set up an empty onboarded BB Pro account whose customer base has 2,100 - 2,500 subscribed recipients (E2E)"),
      (P.paramsToExecute = []));
    function N() {
      (u(),
        Le("empty", [Rt(0, "SENDING_LIMITED", dt), Rt(1, "NOT_SENDING", St)]));
    }
    ((N.doc =
      "Set up an onboarded BB Pro account with a sending limited campaign (25 sent, 20 delivered, 10 read, 2 replies) and a not sending campaign (8 sent, 4 delivered, 3 read, 1 reply), both started more than two days ago (E2E)"),
      (N.paramsToExecute = []));
    function M() {
      (d(), (be = 1));
    }
    ((M.doc =
      "Set up BB Pro campaigns Home whose first campaigns query fails with a network error (E2E)"),
      (M.paramsToExecute = []));
    function w() {
      if (Z == null)
        throw r("err")(
          "seedBizBroadcastProMockAdAccountToken needs a Debug.setupBizBroadcastPro*() GraphQL mock first",
        );
      F() ||
        (o("WAWebFetchAdAccountToken").setToken(
          o("WAWebCommonAdsTypes").asAdAccountToken({ bp_id: z, token: j }),
        ),
        (ee = !0));
    }
    ((w.doc =
      "Seed a fake ad-account token for mocked BB Pro screens only; it persists to prefs, so never use it for real Core sends and clear it after (E2E)"),
      (w.paramsToExecute = []));
    function A() {
      var e,
        t =
          (e = o("WAWebUserPrefsCTWA").getAdAccountToken()) == null
            ? void 0
            : e.token,
        n = t === j || (t == null && ee);
      ((ee = !1), n && o("WAWebFetchAdAccountToken").markTokenAsInvalid());
    }
    ((A.doc =
      "Clear the fake BB Pro ad-account token, also after a reload (E2E)"),
      (A.paramsToExecute = []));
    function F() {
      var e,
        t =
          (e = o("WAWebUserPrefsCTWA").getAdAccountToken()) == null
            ? void 0
            : e.token;
      return t != null && t !== j;
    }
    var O = "1234567890123456",
      B = "1234567890123457",
      W = "1234567890123458",
      q = "1234567890123459",
      U = "Recording audience",
      V = 25,
      H = "1234567890123460",
      G = "1234567890123461",
      z = "1234567890123462",
      j = "bb-pro-mock-ad-account-token",
      K = "Visa ending in 4242",
      Q = 250,
      X = {
        phone_number_status: { waba_display_phone_number: "+1 555-010-0199" },
      },
      Y = {
        business_object_name: null,
        is_subscriber_pool_empty: !1,
        name: null,
        subscriber_pool_audience_size: { lower_bound: 2100, upper_bound: 2500 },
      },
      J = 1767182400,
      Z = null,
      ee = !1,
      te = [],
      ne = [],
      re = "empty",
      oe = 0,
      ae = !1,
      ie = null,
      le = [],
      se = null,
      ue = null,
      ce = !1,
      de = null,
      me = null,
      pe = !1,
      _e = !1,
      fe = [],
      ge = new Set(),
      he = null,
      ye = new Map(),
      Ce = null,
      be = 0,
      ve = null,
      Se = null;
    function Re(e) {
      var t = e === void 0 ? {} : e,
        n = t.subscriberPoolEmpty,
        r = n === void 0 ? !1 : n;
      ((_e = r), Le("empty"));
    }
    function Le(e, t, n) {
      if (
        (t === void 0 && (t = []),
        n === void 0 && (n = []),
        (re = e),
        (oe = 0),
        (te = t),
        (ne = n),
        (ve = null),
        (Se = null),
        Z == null)
      ) {
        var a = self.fetch.bind(self),
          i = o("WAWebGraphQLConstants").generateFacebookGraphqlEndpoint();
        Z = function () {
          Reflect.set(self, "fetch", a);
        };
        var l = 0;
        Reflect.set(self, "fetch", function (e, t) {
          var n,
            o,
            s = e instanceof Request ? e.url : String(e);
          if (s !== i) return a(e, t);
          var u = t == null ? void 0 : t.body;
          if (we(u)) return Promise.reject(r("err")("Failed to fetch"));
          var c = (n = (o = Ae(u)) != null ? o : et(u)) != null ? n : Fe(u);
          if (c != null) return c;
          var d = Be(u) ? se : null,
            m = "234567890123456" + String(l);
          return (
            (l += 1),
            Te({
              data: babelHelpers.extends(
                {},
                ke.reduce(function (e, t) {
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
    ((Re.doc = "Mock BB Pro audience GraphQL responses (E2E)"),
      (Re.paramsToExecute = []));
    var Ee = "bb-pro-campaigns-next-page",
      ke = [je, Ke, Ye, Pe, gt, Je, tt, Oe, Ie];
    function Ie() {
      return {
        viewer: {
          backing_waba: babelHelpers.extends(
            {},
            Ne(),
            {
              id: O,
              is_custom_param_restricted_for_first_party_paid_messaging: !1,
              name: "BB Pro test business",
              owner_business: {
                id: B,
                marketing_message_whatsapp_event_sharing_consent: null,
              },
            },
            pe ? X : {},
            {
              wa_bb_pro_campaigns: { edges: te, page_info: xe() },
              wa_bb_pro_custom_audiences: {
                edges:
                  re === "audience_only"
                    ? [
                        {
                          node: {
                            id: q,
                            name: U,
                            operation_status: { status_code: "NO_STATUS" },
                            subscriber_size: V,
                          },
                        },
                      ]
                    : Xe(),
              },
            },
          ),
        },
        xfb_whatsapp_bb_pro: babelHelpers.extends(
          {
            ad_account: babelHelpers.extends({ id: H }, We(ae, me), {
              currency_code_enum: "USD",
            }),
            default_subscriber_pool: De(),
            sending_restriction: {
              is_sending_allowed: !0,
              minimum_scheduled_send_lead_time_seconds: 3600,
              upsell_business_verification: !1,
            },
          },
          qe(de),
        ),
      };
    }
    function Te(e) {
      return Promise.resolve(
        new Response(JSON.stringify(e), {
          headers: { "Content-Type": "application/json" },
          status: 200,
        }),
      );
    }
    function De() {
      return pe
        ? babelHelpers.extends({ id: W }, Y)
        : _e
          ? { id: W, is_subscriber_pool_empty: !0 }
          : { id: W };
    }
    function xe(e) {
      e === void 0 && (e = 0);
      var t = e < ne.length;
      return { end_cursor: t ? $e(e) : null, has_next_page: t };
    }
    function $e(e) {
      return Ee + "-" + String(e);
    }
    function Pe(e) {
      if (typeof e != "string") return {};
      var t = e,
        n = ne.findIndex(function (e, n) {
          return t.includes('"after":"' + $e(n) + '"');
        }),
        r = ne[n];
      return r == null
        ? {}
        : {
            node: {
              __typename: "WhatsAppBusinessAccount",
              id: O,
              wa_bb_pro_campaigns: { edges: r, page_info: xe(n + 1) },
            },
          };
    }
    function Ne() {
      return ie != null ? { audience_send_max_bid_amount: ie } : {};
    }
    function Me(e) {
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
    function we(e) {
      if (be === 0 || typeof e != "string") return !1;
      var t;
      try {
        var n;
        t = (n = JSON.parse(e)) == null ? void 0 : n.variables;
      } catch (e) {
        return !1;
      }
      return t == null || !Object.hasOwn(t, "after") ? !1 : ((be -= 1), !0);
    }
    function Ae(e) {
      var t;
      if (fe.length === 0 || typeof e != "string") return null;
      var n;
      try {
        var o;
        n = (o = JSON.parse(e)) == null ? void 0 : o.variables;
      } catch (e) {
        return null;
      }
      var a = ot.findIndex(function (e, t) {
        var r;
        return vt(t) === String((r = n) == null ? void 0 : r.campaign_id);
      });
      if (((t = n) == null ? void 0 : t.status) !== "PAUSED" || a === -1)
        return null;
      var i = vt(a),
        l = fe.shift();
      if (l === "network_error")
        return Promise.reject(r("err")("Failed to fetch"));
      l === "stopped" && (ge.add(i), (te = ut()));
      var s = ot[a],
        u = s[0],
        c = s[2],
        d = bt(a);
      return Te({
        data: {
          update_wa_bb_pro_campaign: {
            bb_pro_can_stop: c && !d,
            bb_pro_display_status: d ? "STOPPED" : u,
            id: i,
          },
        },
      });
    }
    function Fe(e) {
      return !ce || !Be(e)
        ? null
        : ((ce = !1), Promise.reject(r("err")("Failed to fetch")));
    }
    function Oe(e) {
      if (typeof e != "string" || !Be(e)) return {};
      var t = JSON.parse(e).variables.start_time,
        n = typeof t == "number" ? ["SCHEDULED", "SCHEDULED", !0] : ot[0];
      return (
        le.push(t != null ? t : null),
        (te = ut(
          new Array(se != null ? le.length : 1).fill(n),
          typeof t == "number" ? t : at,
        )),
        {
          create_wa_bb_pro_campaign: {
            delivery_status_info: { status: n[1] },
            id: vt(0),
          },
        }
      );
    }
    function Be(e) {
      if (!ae || typeof e != "string") return !1;
      try {
        var t;
        return (
          ((t = JSON.parse(e).variables) == null ? void 0 : t.rate_card) != null
        );
      } catch (e) {
        return !1;
      }
    }
    function We(e, t) {
      return e
        ? {
            billing_info: {
              payment_section_details: {
                inline_action: null,
                label: K,
                label_ax: K,
                logos: [],
                primary_action: null,
              },
              required_action: null,
            },
            payment_account: {
              __typename: "AdsPaymentAccountRawDoNotUse",
              id: G,
            },
          }
        : { billing_info: Me(t), payment_account: null };
    }
    function qe(e) {
      if (e == null) return {};
      var t = e === "NOT_STARTED" || e === "PENDING_SUBMISSION";
      return {
        business_verification: {
          completion_time: e === "VERIFIED" ? J : null,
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
          submitted_time: e === "PENDING_REVIEW" ? J : null,
          verification_status: e,
        },
        messaging_limits: {
          current_daily_limit: Q,
          is_business_verified: e === "VERIFIED",
          minimum_daily_limit: Q,
          unique_recipients_last_24h: 0,
          upgrade_requirements: [],
        },
      };
    }
    var Ue = [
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
      Ve = 1767182400,
      He = "1234567890123473";
    function Ge() {
      var e = Ce;
      return e == null
        ? Ue
        : [].concat(Ue, [
            {
              id: He,
              name: "Loyal customers",
              recipientNames: Array.from({ length: e }, function (e, t) {
                return "Customer " + String(t + 1).padStart(2, "0");
              }),
            },
          ]);
    }
    function ze() {
      return re === "multi_audience"
        ? Ge()
        : re === "deletable_audience"
          ? Ue.slice(0, 1)
          : re === "audience_only" || re === "empty"
            ? []
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    re,
                );
              })();
    }
    function je(e) {
      var t = Ue[0];
      return re !== "deletable_audience" ||
        typeof e != "string" ||
        !e.includes('"customAudienceId":"' + t.id + '"')
        ? {}
        : ((re = "empty"),
          { delete_wa_marketing_messages_custom_audience: { success: !0 } });
    }
    function Ke(e) {
      var t,
        n,
        r = Se;
      if (
        r == null ||
        typeof e != "string" ||
        !e.includes('"custom_audience_id"')
      )
        return {};
      var o = JSON.parse(e).variables.input,
        a = ze().find(function (e) {
          var t = e.id;
          return t === String(o == null ? void 0 : o.custom_audience_id);
        });
      if (a == null || o.name != null) return {};
      var i = new Set((t = o.phone_numbers_removed) != null ? t : []);
      return (
        r.set(
          a.id,
          [].concat(
            Qe(a).filter(function (e) {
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
    function Qe(e) {
      var t, n;
      return (t = (n = Se) == null ? void 0 : n.get(e.id)) != null
        ? t
        : e.recipientNames.map(function (t, n) {
            return {
              full_name: t,
              phone_number:
                "1555010" + e.id.slice(-2) + String(n).padStart(2, "0"),
            };
          });
    }
    function Xe() {
      return ze().map(function (e) {
        return {
          node: {
            id: e.id,
            name: e.name,
            operation_status: { status_code: "NO_STATUS" },
            subscriber_size: Qe(e).length,
          },
        };
      });
    }
    function Ye(e) {
      var t = ze().find(function (t) {
        var n = t.id;
        return typeof e == "string" && e.includes('"audienceId":"' + n + '"');
      });
      if (t == null || typeof e != "string") return {};
      var n = Qe(t),
        r = JSON.parse(e).variables,
        o = r.after,
        a = r.first,
        i = o == null ? 0 : Number(o) + 1,
        l = a == null ? n.length : i + Number(a),
        s = l < n.length,
        u = oe > 0;
      return (
        u && (oe -= 1),
        {
          node: {
            __typename: "AdCustomAudience",
            creation_time: Ve,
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
    function Je(e) {
      var t = he;
      if (t == null || typeof e != "string") return {};
      var n = vt(t);
      if (!e.includes('"campaignId":"' + n + '"')) return {};
      var r = ot[t],
        o = r[0],
        a = r[1],
        i = r[2],
        l = bt(t);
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
    function Ze(e) {
      if (typeof e != "string") return null;
      for (var t of ye) {
        var n = t[0],
          r = t[1];
        if (e.includes('"campaignId":"' + n + '"')) return r;
      }
      return null;
    }
    function et(e) {
      return Ze(e) === "request_failed"
        ? Promise.resolve(
            new Response(JSON.stringify({ error: lt }), { status: st }),
          )
        : null;
    }
    function tt(e) {
      return Ze(e) === "campaign_missing" ? { node: null } : {};
    }
    function nt() {
      (A(),
        Z == null || Z(),
        (Z = null),
        (de = null),
        (me = null),
        (pe = !1),
        (_e = !1),
        (fe = []),
        (ge = new Set()),
        (ne = []),
        (ae = !1),
        (ie = null),
        (he = null),
        (oe = 0),
        (le = []),
        R(),
        (ye = new Map()),
        (Ce = null),
        (be = 0),
        (ve = null),
        (Se = null));
    }
    ((nt.doc = "Restore GraphQL responses after a BB Pro audience E2E mock"),
      (nt.paramsToExecute = []));
    var rt = 1440 * 60,
      ot = [
        ["IN_REVIEW", "IN_REVIEW", !0],
        ["ACTIVE", "ACTIVE", !0],
        ["COMPLETED", "COMPLETED", !1],
        ["NOT_APPROVED", "REJECTED", !1],
      ],
      at = 1767182400,
      it = "BBPROCARD",
      lt = { code: 2, message: "Service temporarily unavailable" },
      st = 500;
    function ut(e, t, n) {
      return (
        e === void 0 && (e = ot),
        t === void 0 && (t = at),
        n === void 0 && (n = 0),
        e.map(function (e, r) {
          var o = e[0],
            a = e[1],
            i = e[2],
            l = n + r;
          return {
            cursor: String(l),
            node: {
              __typename: "XFBWhatsAppBusinessMMLiteCampaign",
              bb_pro_can_stop: i && !bt(l),
              bb_pro_display_status: bt(l) ? "STOPPED" : o,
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
              campaign_name: "Campaign " + String(l + 1),
              delivery_status_info: { extra_data: null, status: a },
              id: vt(l),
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
    var dt = {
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
      start_time: at,
      template: null,
    };
    function mt() {
      return {
        cursor: "0",
        node: {
          __typename: "XFBWhatsAppBusinessMMLiteCampaign",
          bb_pro_can_stop: !1,
          bb_pro_display_status: "COMPLETED",
          broadcast_insights: dt,
          campaign_name: "Insights campaign",
          delivery_status_info: { extra_data: null, status: "COMPLETED" },
          id: "345678901234570",
        },
      };
    }
    var pt = 7500;
    function _t(e, t) {
      return babelHelpers.extends({}, dt, {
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
    function ft(e) {
      return {
        cursor: "0",
        node: {
          __typename: "XFBWhatsAppBusinessMMLiteCampaign",
          bb_pro_can_stop: !1,
          bb_pro_display_status: "COMPLETED",
          broadcast_insights: e,
          campaign_name: "Media campaign",
          delivery_status_info: { extra_data: null, status: "COMPLETED" },
          id: vt(0),
        },
      };
    }
    function gt(e) {
      var t = ve,
        n = vt(0);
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
    var ht = 3600,
      yt = 0.5;
    function Ct(e, t, n) {
      return {
        cursor: String(e),
        node: {
          __typename: "XFBWhatsAppBusinessMMLiteCampaign",
          bb_pro_can_stop: !0,
          bb_pro_display_status: t,
          broadcast_insights: n,
          campaign_name: "Campaign " + String(e + 1),
          delivery_status_info: { extra_data: null, status: t },
          id: vt(e),
        },
      };
    }
    function bt(e) {
      return ge.has(vt(e));
    }
    function vt(e) {
      return "34567890123456" + String(e);
    }
    var St = babelHelpers.extends({}, dt, {
      ads_amount_spent: 0.4,
      ads_delivered: { count: 4 },
      first_customer_reply: { count: 1 },
      read: { count: 3 },
      read_rate: 75,
      reply_rate: 25,
      sent: { count: 8 },
    });
    function Rt(e, t, n) {
      return {
        cursor: String(e),
        node: {
          __typename: "XFBWhatsAppBusinessMMLiteCampaign",
          bb_pro_can_stop: !1,
          bb_pro_display_status: t,
          broadcast_insights: n,
          campaign_name: "Campaign " + String(e + 1),
          delivery_status_info: { extra_data: null, status: "ACTIVE" },
          id: vt(e),
        },
      };
    }
    async function Lt() {
      var e = await o("WAWebBroadcastListAction").createBroadcastListAction({
        broadcastListName: U,
        contacts: [],
        customAudienceFbid: q,
      });
      return (
        await o("WAWebDebugBizBroadcastChatUtils").whenBroadcastChatVisible(e),
        e
      );
    }
    ((Lt.doc =
      "Create the local chat of the mocked BB Pro audience, no UI (E2E)"),
      (Lt.paramsToExecute = []));
    async function Et(e, t, n, a) {
      a === void 0 && (a = "home_status");
      var i = o("WAWebDebugBizBroadcastChatUtils").getActiveBroadcastJid(),
        l = vt(e);
      (a === "home_status" ? (he = e) : ye.set(l, a),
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
    Et.doc =
      "Seed the active Pro chat with a mocked campaign card with a quick reply (E2E)";
    function kt(e, t) {
      return o(
        "WAWebBizBroadcastProUpdateCampaignAction",
      ).rescheduleBizBroadcastProCampaign(e, t);
    }
    kt.doc =
      "Reschedule a BB Pro campaign: new start (epoch s); stop auto-set to +5d";
    var It = {
      clearBizBroadcastProMockAdAccountToken: A,
      createBizBroadcastProMockAudienceChat: Lt,
      createBizBroadcastProMockCampaignCardForActiveChat: Et,
      failNextBizBroadcastProCampaignCreate: S,
      getBizBroadcastProCampaignCreateStartTimes: C,
      holdBizBroadcastProCampaignCreates: b,
      mockBizBroadcastProAudienceGraphQLResponses: Re,
      releaseBizBroadcastProCampaignCreates: v,
      rescheduleBizBroadcastProCampaign: kt,
      restoreBizBroadcastProAudienceGraphQLResponses: nt,
      seedBizBroadcastProMockAdAccountToken: w,
      setBizBroadcastProFirstTimeSetup: s,
      setBizBroadcastProNuxEligible: e,
      setBizBroadcastProOnboarded: u,
      setupBizBroadcastProAdCreditsHome: $,
      setupBizBroadcastProAudienceOnlyHome: L,
      setupBizBroadcastProCampaignsHome: d,
      setupBizBroadcastProCampaignsHomeFailingOnce: M,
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
    l.default = It;
  },
  98,
);
