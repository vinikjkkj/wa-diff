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
      return (
        e === void 0 && (e = !1),
        r("justknobx")._("7207")
          ? e
            ? r("qex")._("4207") === !0
            : r("qex")._("5052") === !0
          : !1
      );
    }
    function p(e, t, n) {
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
    function _(e) {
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
    function f(e, t, n) {
      var o = e === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT && !t,
        a = o ? _(n) : null;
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
    function g(e, t, n) {
      var r;
      return C((r = _(e)) != null ? r : y(t), n);
    }
    function h(e, t, n) {
      var a, i;
      return d == null ||
        e !== r("AdsAPIObjectives").OUTCOME_ENGAGEMENT ||
        t.length !== 1 ||
        !o("AdsEngagementDefaultRelevancyStoreUtils").isUnpublishedCreation(
          t[0],
        )
        ? n
        : (a = C((i = d.locationRow) != null ? i : y(n), !0)) != null
          ? a
          : n;
    }
    function y(t) {
      return t != null && e.has(t) ? t : null;
    }
    function C(e, t) {
      return e == null || (u(e), !m(t))
        ? null
        : r("AdsAPIOptimizationGoals").CONVERSATIONS;
    }
    function b(e, t, n, o, a) {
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
      (l.isExcludedCreation = p),
      (l.classifyEngagementDefaultRow = _),
      (l.maybeApplyEngagementLocationOverride = f),
      (l.maybeOverrideEngagementGoalWithConversations = g),
      (l.maybeOverrideEngagementGoalOnChange = h),
      (l.logEngagementReDefaultPreflightExposure = b));
  },
  98,
);
