__d(
  "logMAIBAMSHFunnelEvent",
  [
    "CurrentUser",
    "MAIBAMSHFunnelCurrentTool",
    "MAIBAUGPAdsManagerTools",
    "MaibaMshFunnelFalcoEvent",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["reason"],
      s = ["outcome"],
      u = new Set(r("MAIBAUGPAdsManagerTools"));
    function c() {
      var e = r("MAIBAMSHFunnelCurrentTool")();
      return e != null && u.has(e)
        ? "ads_manager"
        : e === "Commerce Manager"
          ? "commerce_manager"
          : e === "MBS" || e === "MBS (Android)" || e === "MBS (iOS)"
            ? "mbs"
            : null;
    }
    function d(e, t, n) {
      r("MaibaMshFunnelFalcoEvent").log(function () {
        return {
          action: n.action,
          ad_account_id: n.adAccountId,
          application_id: n.applicationId,
          business_id: n.businessId,
          conversation_id: n.conversationId,
          user_message_otid: n.userMessageOTID,
          error_code: n.errorCode,
          error_message: n.errorMessage,
          flow_id: n.flowId,
          is_employee: r("CurrentUser").isEmployee(),
          is_test_user: r("CurrentUser").isTestUser(),
          layer: t,
          maiba_request_id: n.maibaRequestId,
          partner: n.partner,
          pixel_id: n.pixelId,
          render_surface: n.renderSurface,
          stage: e,
          status: n.status,
          surface: c(),
        };
      });
    }
    function m(e, t) {
      var n = t.action,
        r = t.businessId,
        o = t.flowId,
        a = t.pixelId;
      try {
        d(e, "js_cta", {
          action: n,
          businessId: r,
          flowId: o,
          pixelId: a,
          renderSurface: "composed_text_v1_web",
        });
      } catch (e) {}
    }
    function p(e) {
      d("cta_render_attempted", "js_cta", e);
    }
    function _(e) {
      d("cta_render_loading", "js_cta", e);
    }
    function f(e) {
      d("cta_rendered", "js_cta", e);
    }
    function g(t) {
      var n = t.reason,
        r = babelHelpers.objectWithoutPropertiesLoose(t, e);
      d(
        "cta_render_blocked",
        "js_cta",
        babelHelpers.extends({}, r, { errorCode: n }),
      );
    }
    function h(e) {
      d("cta_clicked", "js_cta", e);
    }
    function y(e) {
      var t = e.outcome,
        n = babelHelpers.objectWithoutPropertiesLoose(e, s);
      d(
        "cta_action_outcome",
        "js_cta",
        babelHelpers.extends({}, n, { status: t }),
      );
    }
    function C(e) {
      d(
        "synthetic_started",
        "js_bridge",
        babelHelpers.extends({}, e, { status: "started" }),
      );
    }
    function b(e) {
      d(
        "msh_complete",
        "js_bridge",
        babelHelpers.extends({}, e, { status: "complete" }),
      );
    }
    function v(e) {
      d(
        "msh_cancel",
        "js_bridge",
        babelHelpers.extends({}, e, { status: "cancel" }),
      );
    }
    function S(e) {
      d(
        "msh_error",
        "js_bridge",
        babelHelpers.extends({}, e, { status: "error" }),
      );
    }
    function R(e) {
      d("msh_dropped_invalid", "js_bridge", e);
    }
    ((l.logMAIBARecommendationJourney = m),
      (l.logMAIBAMSHFunnelCTARenderAttempted = p),
      (l.logMAIBAMSHFunnelCTARenderLoading = _),
      (l.logMAIBAMSHFunnelCTARendered = f),
      (l.logMAIBAMSHFunnelCTARenderBlocked = g),
      (l.logMAIBAMSHFunnelCTAClicked = h),
      (l.logMAIBAMSHFunnelCTAActionOutcome = y),
      (l.logMAIBAMSHFunnelSyntheticStarted = C),
      (l.logMAIBAMSHFunnelMSHComplete = b),
      (l.logMAIBAMSHFunnelMSHCancel = v),
      (l.logMAIBAMSHFunnelMSHError = S),
      (l.logMAIBAMSHFunnelMSHDroppedInvalid = R));
  },
  98,
);
