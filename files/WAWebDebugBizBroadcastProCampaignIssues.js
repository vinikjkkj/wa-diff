__d(
  "WAWebDebugBizBroadcastProCampaignIssues",
  [
    "WAWebBizBroadcastProCampaignIssueBillingLaunchStub",
    "WAWebBizBroadcastProCampaignStatusRefreshQuery",
    "WAWebBizBroadcastProCampaignTableQuery",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "345678901234590",
      s = {
        delivery_impact: "BLOCKED",
        issue_key: "PAYMENT_EXPIRED",
        severity: "ERROR",
      },
      u = { canStop: !0, displayStatus: "NOT_SENDING", hasLinkedAudience: !0 },
      c = {
        completed: babelHelpers.extends({}, u, {
          canStop: !1,
          displayStatus: "COMPLETED",
          issues: [s],
        }),
        expired_payment: babelHelpers.extends({}, u, { issues: [s] }),
        missing_payment: babelHelpers.extends({}, u, {
          issues: [
            babelHelpers.extends({}, s, { issue_key: "NO_PAYMENT_SETUP" }),
          ],
        }),
        no_issues: babelHelpers.extends({}, u, { issues: [] }),
        rejected_template: babelHelpers.extends({}, u, {
          displayStatus: "NOT_APPROVED",
          issues: [
            babelHelpers.extends({}, s, { issue_key: "TEMPLATE_REJECTED" }),
          ],
        }),
        several_issues: babelHelpers.extends({}, u, {
          issues: [
            s,
            {
              delivery_impact: "LIMITED",
              issue_key: "TEMPLATE_PAUSED",
              severity: "WARNING",
            },
          ],
        }),
        small_audience: babelHelpers.extends({}, u, {
          issues: [
            babelHelpers.extends({}, s, { issue_key: "LIMITED_AUDIENCE_SIZE" }),
          ],
        }),
        small_audience_unlinked: babelHelpers.extends({}, u, {
          hasLinkedAudience: !1,
          issues: [
            babelHelpers.extends({}, s, { issue_key: "LIMITED_AUDIENCE_SIZE" }),
          ],
        }),
        stopped: babelHelpers.extends({}, u, {
          canStop: !1,
          displayStatus: "STOPPED",
          issues: [s],
        }),
      },
      d = null,
      m = [];
    function p(e, t, n) {
      ((d = babelHelpers.extends({}, c[e], {
        account: n,
        billing: t,
        failingReadDeliveredCount: null,
      })),
        (m = []),
        o(
          "WAWebBizBroadcastProCampaignIssueBillingLaunchStub",
        ).setCampaignIssueBillingLaunchStub(function (e) {
          m = [].concat(m, [e]);
        }));
    }
    function _() {
      ((d = null),
        (m = []),
        o(
          "WAWebBizBroadcastProCampaignIssueBillingLaunchStub",
        ).setCampaignIssueBillingLaunchStub(null));
    }
    function f() {
      return m;
    }
    ((f.doc =
      "List the billing flows campaign issue buttons asked to open while the campaign issues fixture is set up; the fixture never opens live billing (E2E)"),
      (f.paramsToExecute = []));
    function g(e) {
      var t = d;
      if (t == null)
        throw r("err")("Set up a BB Pro campaign issues fixture first");
      d = babelHelpers.extends({}, t, { failingReadDeliveredCount: e });
    }
    ((g.doc =
      "Make the next read of the campaign issues fixture fail only on bb_pro_delivery_issues while serving the given Delivered count; later reads serve the baseline again (E2E)"),
      (g.paramsToExecute = [24]));
    function h(e) {
      var t = d;
      if (t == null) return null;
      var n = t.account,
        r = L(t, e);
      return [
        {
          cursor: "0",
          node: babelHelpers.extends({}, r, {
            broadcast_insights: babelHelpers.extends(
              {},
              n.insights,
              r.broadcast_insights,
              {
                custom_audience_id: t.hasLinkedAudience ? n.audienceId : null,
                customer_list_name: t.hasLinkedAudience ? n.audienceName : null,
              },
            ),
            campaign_name: "Issues campaign",
            delivery_status_info: { extra_data: null, status: "ACTIVE" },
          }),
        },
      ];
    }
    function y(e) {
      var t = d;
      return t == null || !E(e)
        ? {}
        : {
            node: babelHelpers.extends({}, L(t, e), {
              delivery_status_info: { status: "ACTIVE" },
            }),
          };
    }
    function C() {
      var e = d;
      return e == null
        ? null
        : {
            billing_info: b(e),
            payment_account: {
              __typename: "AdsPaymentAccountRawDoNotUse",
              id: o("WAWebBizBroadcastProCampaignIssueBillingLaunchStub")
                .CAMPAIGN_ISSUE_FIXTURE_PAYMENT_ACCOUNT_ID,
            },
          };
    }
    function b(e) {
      var t = function (n) {
        return {
          inline_action: n,
          label: e.account.paymentMethodLabel,
          label_ax: e.account.paymentMethodLabel,
          logos: [],
          primary_action: null,
        };
      };
      return e.billing === "add"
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
        : e.billing === "inline_add"
          ? {
              payment_section_details: t({
                label: "Add payment method",
                wizard_name: "ADD_PM_WABA",
                wizard_props_json: "{}",
              }),
              required_action: null,
            }
          : e.billing === "update"
            ? {
                payment_section_details: t({
                  label: "Update payment method",
                  wizard_name: "EDIT_PRIMARY_PM",
                  wizard_props_json: "{}",
                }),
                required_action: null,
              }
            : e.billing === "none"
              ? { payment_section_details: t(null), required_action: null }
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e.billing,
                  );
                })();
    }
    function v(e) {
      var t = d;
      if (t == null || t.failingReadDeliveredCount == null) return null;
      var n = S(e);
      return n == null
        ? null
        : ((d = babelHelpers.extends({}, t, {
            failingReadDeliveredCount: null,
          })),
          {
            errors: [
              { message: "Mock BB Pro campaign issues failure", path: n },
            ],
          });
    }
    function S(t) {
      if (typeof t != "string") return null;
      var n = R(t);
      return (n == null ? void 0 : n.variables.includeIssues) !== !0
        ? null
        : n.docID ===
            o("WAWebBizBroadcastProCampaignTableQuery").proCampaignTableQuery
              .params.id
          ? [
              "viewer",
              "backing_waba",
              "wa_bb_pro_campaigns",
              "edges",
              0,
              "node",
              "bb_pro_delivery_issues",
            ]
          : n.docID ===
                o("WAWebBizBroadcastProCampaignStatusRefreshQuery")
                  .proCampaignStatusRefreshQuery.params.id &&
              n.variables.campaignId === e
            ? ["node", "bb_pro_delivery_issues"]
            : null;
    }
    function R(e) {
      var t;
      try {
        t = JSON.parse(e);
      } catch (e) {
        return null;
      }
      if (t == null || typeof t != "object") return null;
      var n = t.variables;
      return n != null && typeof n == "object"
        ? { docID: t.doc_id, variables: n }
        : null;
    }
    function L(t, n) {
      var r = t.failingReadDeliveredCount,
        o = r != null && S(n) != null ? r : null;
      return {
        __typename: "XFBWhatsAppBusinessMMLiteCampaign",
        bb_pro_can_stop: t.canStop,
        bb_pro_delivery_issues: o == null ? t.issues : [],
        bb_pro_display_status: t.displayStatus,
        broadcast_insights: {
          ads_delivered: {
            count: o != null ? o : t.account.insights.ads_delivered.count,
          },
        },
        id: e,
      };
    }
    function E(t) {
      return typeof t == "string" && t.includes('"campaignId":"' + e + '"');
    }
    ((l.startMockBizBroadcastProCampaignIssues = p),
      (l.clearMockBizBroadcastProCampaignIssues = _),
      (l.getBizBroadcastProCampaignIssuesBillingLaunches = f),
      (l.failNextBizBroadcastProCampaignIssuesRead = g),
      (l.getMockBizBroadcastProCampaignIssuesEdges = h),
      (l.getMockBizBroadcastProCampaignIssuesStatus = y),
      (l.getMockBizBroadcastProCampaignIssuesBilling = C),
      (l.takeMockBizBroadcastProCampaignIssuesErrors = v),
      (l.readGraphQLRequest = R));
  },
  98,
);
