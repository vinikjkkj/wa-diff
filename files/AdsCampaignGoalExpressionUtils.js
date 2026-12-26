__d(
  "AdsCampaignGoalExpressionUtils",
  [
    "AdsCampaignGoalAutoCAUtils",
    "AudienceLabelsGKUtils",
    "gkx",
    "justknobx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("qex")._("4754");
    }
    function s() {
      return r("qex")._("1754") === !0;
    }
    function u(e) {
      var t = e.isCTVEnabled,
        n = t === void 0 ? !1 : t,
        r = e.isHECEnabled;
      return r || n ? !1 : s() ? !0 : c();
    }
    function c() {
      return r("gkx")("22488");
    }
    function d() {
      var e = r("gkx")("22658"),
        t = f(),
        n = o("AudienceLabelsGKUtils").isNCALabelsExclusionQEEnabled();
      return e || t || n;
    }
    function m() {
      return u({ isHECEnabled: !1 }) && r("gkx")("8095");
    }
    function p(e) {
      return e === 2 || e === 1 || e === 3 || e === 6;
    }
    function _(e) {
      var t,
        n =
          (t =
            e == null
              ? void 0
              : e.some(function (e) {
                  return p(e);
                })) != null
            ? t
            : !1;
      return (
        n &&
        o("AudienceLabelsGKUtils").isL2CustomAudienceLabelSelectionGKEnabled()
      );
    }
    function f() {
      return r("qex")._("5072") === !0;
    }
    function g() {
      return f() ? "with_opt_out" : "control";
    }
    function h(e, t) {
      var n,
        r =
          (n =
            e == null
              ? void 0
              : e.some(function (e) {
                  return p(e);
                })) != null
            ? n
            : !1;
      return !r || !o("AdsCampaignGoalAutoCAUtils").isAutoCAApplied(t)
        ? !1
        : f();
    }
    function y(e, t) {
      var n,
        r =
          (n =
            e == null
              ? void 0
              : e.some(function (e) {
                  return p(e);
                })) != null
            ? n
            : !1;
      return !r || o("AdsCampaignGoalAutoCAUtils").isAutoCAApplied(t)
        ? !1
        : f();
    }
    function C(e) {
      return e !== 2;
    }
    function b(e) {
      return (
        e.length > 0 &&
        e.every(function (e) {
          return e === 1;
        })
      );
    }
    function v() {
      return r("gkx")("21249") && r("qex")._("470") === !0 ? s() : !1;
    }
    function S() {
      return r("justknobx")._("7587");
    }
    function R(e, t) {
      return e && t ? 6 : e ? 1 : t ? 3 : 2;
    }
    ((l.getArm = e),
      (l.hasGoalExpressionGAAccess = s),
      (l.shouldUseGoalExpression = u),
      (l.shouldUseGoalExpressionFull = c),
      (l.shouldSplitExclusionSection = d),
      (l.shouldShowVARInGoalExpression = m),
      (l.isNCAGoalType = p),
      (l.shouldShowAudienceLabelSelection = _),
      (l.isAutoCAExperienceEnabled = f),
      (l.getAutoCAExperimentArm = g),
      (l.shouldShowAutoCA = h),
      (l.shouldOfferAutoCA = y),
      (l.shouldApplyNCAExclusionRecommendations = C),
      (l.isExclusionAutoSelected = b),
      (l.shouldAutoOptInNCAGoal = v),
      (l.isNCAAutoOptInCustomersLabelDefaultEnabled = S),
      (l.getGoalTypeForEngagedAudiences = R));
  },
  98,
);
