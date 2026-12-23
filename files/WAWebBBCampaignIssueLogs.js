__d(
  "WAWebBBCampaignIssueLogs",
  ["WAWebBBLoggerTypes"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.VIEW,
        extraAttributes: {
          campaign_id: t,
          issue_count: n.length,
          issue_keys: n.join(","),
        },
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.CAMPAIGN_ISSUES_CHIP,
      });
    }
    function s(e, t, n) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.VIEW,
        extraAttributes: {
          campaign_id: t.campaignId,
          index: n,
          issue_key: t.issueKey,
        },
        surface: f(t.surface),
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.CAMPAIGN_ISSUE,
      });
    }
    function u(e, t, n) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.VIEW,
        extraAttributes: _(t, n),
        surface: f(t.surface),
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.CAMPAIGN_ISSUE_ACTION,
      });
    }
    function c(e, t, n) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        extraAttributes: _(t, n),
        surface: f(t.surface),
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.CAMPAIGN_ISSUE_ACTION,
      });
    }
    function d(e, t, n, r) {
      var a = r.phase,
        i = r.result,
        l = r.returnCode;
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.API,
        extraAttributes: babelHelpers.extends({}, _(t, n), {
          phase: a,
          result: i,
          return_code: l != null ? l : void 0,
        }),
        surface: f(t.surface),
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.CAMPAIGN_ISSUE_ACTION,
      });
    }
    function m(e, t, n) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.API,
        extraAttributes: { campaign_id: n, source: t },
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.CAMPAIGN_ISSUES_LOAD,
      });
    }
    function p(e, t, n, r) {
      e({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.API,
        extraAttributes: { action: n, campaign_id: t, outcome: r },
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_BROADCAST_INFO_DRAWER,
        userActionTarget:
          o("WAWebBBLoggerTypes").UserActionTarget.CAMPAIGN_DELIVERY_ACTION,
      });
    }
    function _(e, t) {
      return {
        campaign_id: e.campaignId,
        issue_action: t,
        issue_key: e.issueKey,
      };
    }
    function f(e) {
      return e === "details"
        ? o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_BROADCAST_INFO_DRAWER
        : o("WAWebBBLoggerTypes").SURFACE_TYPE.BB_HOME;
    }
    ((l.campaignIssuesShown = e),
      (l.campaignIssueViewed = s),
      (l.campaignIssueActionOffered = u),
      (l.campaignIssueActionClicked = c),
      (l.campaignIssueActionCompleted = d),
      (l.campaignIssuesLoadFailed = m),
      (l.campaignDeliveryActionSettled = p));
  },
  98,
);
