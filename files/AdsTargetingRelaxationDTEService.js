__d(
  "AdsTargetingRelaxationDTEService",
  ["AdsAPIOptimizationGoals", "AdsTargetingRelaxationService"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (function (e) {
        function t(n, r) {
          var o;
          return (
            (o = e.call(this, n) || this),
            (o.isDteOnGoal = !1),
            (o.optimization_goal = r),
            r != null &&
              (o.isDteOnGoal = t.$AdsTargetingRelaxationDTEService$p_1.has(r)),
            o
          );
        }
        (babelHelpers.inheritsLoose(t, e),
          (t.isDefaultOptedOutOptimizationGoal = function (n) {
            return n != null && t.$AdsTargetingRelaxationDTEService$p_2.has(n);
          }),
          (t.isEligibleForRelaxation = function (n) {
            return !!(
              t.$AdsTargetingRelaxationDTEService$p_1.has(n) ||
              t.$AdsTargetingRelaxationDTEService$p_2.has(n)
            );
          }));
        var n = t.prototype;
        return (
          (n.getMessageTypeToShow = function () {
            return this.isDteOnGoal ? "safe" : "unsafe";
          }),
          (n.getTargetingOptimizationFieldValue = function () {
            return this.isDteOnGoal ? "expansion_all" : "none";
          }),
          (n.isDTE = function () {
            return !0;
          }),
          (n.isDTaaS = function () {
            return !1;
          }),
          (n.isDTEDefaultOptedIn = function () {
            return this.isDteOnGoal;
          }),
          (n.isDTEDefaultOptedOut = function () {
            return !this.isDteOnGoal;
          }),
          t
        );
      })(r("AdsTargetingRelaxationService"));
    ((s.$AdsTargetingRelaxationDTEService$p_1 = new Set([
      (e = r("AdsAPIOptimizationGoals")).NONE,
    ])),
      (s.$AdsTargetingRelaxationDTEService$p_2 = new Set([
        e.THRUPLAY,
        e.AD_RECALL_LIFT,
        e.REACH,
        e.TWO_SECOND_CONTINUOUS_VIDEO_VIEWS,
        e.SIX_SECOND_VIDEO_VIEWS,
        e.PAGE_LIKES,
        e.VISIT_INSTAGRAM_PROFILE,
        e.VIDEO_VIEWS,
        e.POST_ENGAGEMENT,
        e.EVENT_RESPONSES,
        e.IMPRESSIONS,
        e.ENGAGED_USERS,
        e.ENGAGED_REACH,
        e.BRAND_AWARENESS,
      ])),
      (l.default = s));
  },
  98,
);
