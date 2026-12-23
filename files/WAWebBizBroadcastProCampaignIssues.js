__d(
  "WAWebBizBroadcastProCampaignIssues",
  ["WAWebBusinessBroadcastsGatingUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e.flatMap(function (e) {
        var t = m(e.issue_key);
        return t == null
          ? []
          : [
              {
                deliveryImpact: e.delivery_impact,
                issueKey: t,
                severity: e.severity,
              },
            ];
      });
    }
    function s(e) {
      var t = String(e.displayStatus),
        n = e.issues;
      return t === "PAUSED" ||
        t === "STOPPED" ||
        t === "COMPLETED" ||
        n === void 0 ||
        !o(
          "WAWebBusinessBroadcastsGatingUtils",
        ).isBizBroadcastProCampaignIssuesEnabled()
        ? { kind: "hidden" }
        : n == null
          ? { kind: "unavailable" }
          : n.length === 0
            ? { kind: "hidden" }
            : { issues: n, kind: "issues" };
    }
    function u(e, t) {
      var n = s(e);
      return (
        n.kind === "issues" &&
        n.issues.some(function (e) {
          return e.issueKey === t;
        })
      );
    }
    function c(e) {
      return (
        e.issues != null &&
        o(
          "WAWebBusinessBroadcastsGatingUtils",
        ).isBizBroadcastProCampaignIssuesEnabled()
      );
    }
    function d(e) {
      return String(e.severity) === "ERROR";
    }
    function m(e) {
      return e === "CUSTOMER_LIST_REMOVED"
        ? "CUSTOMER_LIST_REMOVED"
        : e === "INTERNAL_ERROR"
          ? "INTERNAL_ERROR"
          : e === "LIMITED_AUDIENCE_SIZE"
            ? "LIMITED_AUDIENCE_SIZE"
            : e === "NO_PAYMENT_SETUP"
              ? "NO_PAYMENT_SETUP"
              : e === "PAYMENT_EXPIRED"
                ? "PAYMENT_EXPIRED"
                : e === "PHONE_NUMBER_DISPLAY_NAME_UNAPPROVED"
                  ? "PHONE_NUMBER_DISPLAY_NAME_UNAPPROVED"
                  : e === "PHONE_NUMBER_MESSAGING_LIMIT_REACHED"
                    ? "PHONE_NUMBER_MESSAGING_LIMIT_REACHED"
                    : e === "TEMPLATE_DISABLED"
                      ? "TEMPLATE_DISABLED"
                      : e === "TEMPLATE_PAUSED"
                        ? "TEMPLATE_PAUSED"
                        : e === "TEMPLATE_REJECTED"
                          ? "TEMPLATE_REJECTED"
                          : null;
    }
    ((l.toProCampaignIssues = e),
      (l.getProCampaignIssuesView = s),
      (l.hasVisibleProCampaignIssue = u),
      (l.hasProCampaignIssuesList = c),
      (l.isProCampaignIssueError = d));
  },
  98,
);
