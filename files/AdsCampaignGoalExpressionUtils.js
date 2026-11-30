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
    function u(t) {
      var n = t.isCTVEnabled,
        o = n === void 0 ? !1 : n,
        a = t.isHECEnabled;
      if (a || o) return !1;
      if (s() || r("gkx")("22488")) return !0;
      var i = e();
      return i != null;
    }
    function c() {
      if (r("gkx")("22488")) return !0;
      var t = e();
      return t === "treatment_full";
    }
    function d() {
      var e = r("gkx")("22658"),
        t = g(),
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
      return r("qex")._("5061") === !0;
    }
    function g() {
      var e = r("qex")._("5072") === !0,
        t = f();
      return e || t;
    }
    function h() {
      return f() ? "without_opt_out" : g() ? "with_opt_out" : "control";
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
      return !r || !o("AdsCampaignGoalAutoCAUtils").isAutoCAApplied(t)
        ? !1
        : g();
    }
    function C(e, t) {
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
        : g();
    }
    function b(e) {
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
      return n ? f() : !1;
    }
    function v(e) {
      return e !== 2;
    }
    function S(e) {
      return (
        e.length > 0 &&
        e.every(function (e) {
          return e === 1;
        })
      );
    }
    function R() {
      if (!r("gkx")("21249")) return !1;
      if (r("qex")._("470") === !0) return s();
      var t = e();
      return t != null;
    }
    function L() {
      return r("justknobx")._("7587");
    }
    function E(e, t) {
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
      (l.isAutoCAWithoutOptOutEnabled = f),
      (l.isAutoCAExperienceEnabled = g),
      (l.getAutoCAExperimentArm = h),
      (l.shouldShowAutoCA = y),
      (l.shouldOfferAutoCA = C),
      (l.shouldShowAutoCARetentionSection = b),
      (l.shouldApplyNCAExclusionRecommendations = v),
      (l.isExclusionAutoSelected = S),
      (l.shouldAutoOptInNCAGoal = R),
      (l.isNCAAutoOptInCustomersLabelDefaultEnabled = L),
      (l.getGoalTypeForEngagedAudiences = E));
  },
  98,
);
