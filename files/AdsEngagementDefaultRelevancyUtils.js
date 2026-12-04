__d(
  "AdsEngagementDefaultRelevancyUtils",
  [
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsCampaignGroupLVACardUtils",
    "AdsEngagementDefaultRelevancyStoreUtils",
    "AdsInterfacesLogger",
    "AdsManagerIGLoginUtils",
    "AdsPromotedObjectTypes",
    "gkx",
    "justknobx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set([
        r("AdsAPIOptimizationGoals").MESSAGING_DEEP_CONVERSATION_AND_FOLLOW,
      ]),
      s = null;
    function u(e) {
      s = e;
    }
    function c() {
      return s;
    }
    var d = null;
    function m(e) {
      if ((e === void 0 && (e = !1), !r("justknobx")._("7207"))) return !1;
      var t = e ? r("qex")._("4207") === !0 : r("qex")._("5052") === !0;
      return t || p(e);
    }
    function p(e) {
      return r("gkx")("2334")
        ? e
          ? (r("qex")._("250"), r("qex")._("975") === !0)
          : r("qex")._("128") === !0
        : !1;
    }
    function _(e, t, n) {
      var r, a;
      return (
        o("AdsManagerIGLoginUtils").getIsIGLogin(e) ||
        o("AdsCampaignGroupLVACardUtils").isFBLiveVideoAdType(
          (r = t.live_video_ad_campaign_config) == null
            ? void 0
            : r.live_video_ad_type,
        ) ||
        ((a = n.promoted_object) == null ? void 0 : a.live_video_destination) !=
          null
      );
    }
    function f(e) {
      return e == null ||
        e.conversion_location === r("AdsPromotedObjectTypes").PIXEL ||
        e.conversion_location === r("AdsPromotedObjectTypes").MOBILE_APP
        ? r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS
        : e.conversion_location === r("AdsPromotedObjectTypes").PHONE_CALL
          ? r("AdsAPIOptimizationGoals").QUALITY_CALL
          : e.conversion_location === r("AdsPromotedObjectTypes").VIDEO &&
              e.source === "spend"
            ? r("AdsAPIOptimizationGoals").THRUPLAY
            : null;
    }
    function g(e, t, n) {
      var o = e === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT && !t,
        a = o ? f(n) : null;
      return (
        u(a),
        (d = o ? { locationRow: a } : null),
        a == null || !m()
          ? null
          : babelHelpers.extends({}, n, {
              conversion_location: r("AdsPromotedObjectTypes").MESSENGER,
              source: "engagement_default_relevancy",
            })
      );
    }
    function h(e, t, n) {
      var r;
      return b((r = f(e)) != null ? r : C(t), n);
    }
    function y(e, t, n) {
      var a, i;
      return d == null ||
        e !== r("AdsAPIObjectives").OUTCOME_ENGAGEMENT ||
        t.length !== 1 ||
        !o("AdsEngagementDefaultRelevancyStoreUtils").isUnpublishedCreation(
          t[0],
        )
        ? n
        : (a = b((i = d.locationRow) != null ? i : C(n), !0)) != null
          ? a
          : n;
    }
    function C(t) {
      return t != null && e.has(t) ? t : null;
    }
    function b(e, t) {
      return e == null || (u(e), !m(t))
        ? null
        : r("AdsAPIOptimizationGoals").CONVERSATIONS;
    }
    function v(e, t, n, o, a) {
      var i,
        l = c();
      if (l != null) {
        var s = m(!0);
        r("AdsInterfacesLogger").log({
          eventName: "engagement_redefault_preflight_exposure",
          data:
            ((i = {}),
            (i.ad_account_id = e.account_id),
            (i.campaign_id = a),
            (i.objective = t),
            (i.optimization_goal = o),
            (i.campaign_destination_type = n),
            (i.source = s ? "test" : "control"),
            (i.event_source = l),
            i),
        });
      }
    }
    ((l.setEligibleEngagementDefaultRow = u),
      (l.getEligibleEngagementDefaultRow = c),
      (l.isInEngagementDefaultRelevancyQE = m),
      (l.isExcludedCreation = _),
      (l.classifyEngagementDefaultRow = f),
      (l.maybeApplyEngagementLocationOverride = g),
      (l.maybeOverrideEngagementGoalWithConversations = h),
      (l.maybeOverrideEngagementGoalOnChange = y),
      (l.logEngagementReDefaultPreflightExposure = v));
  },
  98,
);
