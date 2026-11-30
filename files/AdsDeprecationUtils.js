__d(
  "AdsDeprecationUtils",
  ["fbt", "AdsAPIObjectives", "AdsAPIOptimizationGoals", "immutable"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d,
      m = s._(/*BTDS*/ ""),
      p = s._(/*BTDS*/ ""),
      _ = s._(/*BTDS*/ ""),
      f = s._(/*BTDS*/ ""),
      g = s._(/*BTDS*/ ""),
      h = new Set([
        (c = r("AdsAPIObjectives")).CANVAS_APP_ENGAGEMENT,
        c.CANVAS_APP_INSTALLS,
        c.LOCAL_AWARENESS,
        c.MOBILE_APP_ENGAGEMENT,
        c.MOBILE_APP_INSTALLS,
        c.OFFER_CLAIMS,
        c.NONE,
      ]),
      y = new Set([(d = r("AdsAPIOptimizationGoals")).PAGE_LIKES]),
      C = r("immutable").Map(
        ((e = {}),
        (e[d.POST_ENGAGEMENT] = [c.PAGE_LIKES]),
        (e[d.IMPRESSIONS] = [c.APP_INSTALLS]),
        (e[d.OFFLINE_CONVERSIONS] = [c.WEBSITE_CONVERSIONS]),
        e),
      ),
      b = r("immutable").Map(
        ((u = {}),
        (u[d.IMPRESSIONS] = [c.PAGE_LIKES]),
        (u[d.REACH] = [c.PRODUCT_CATALOG_SALES]),
        (u[d.VIDEO_VIEWS] = [c.VIDEO_VIEWS]),
        (u[d.OFFSITE_CONVERSIONS] = [c.LINK_CLICKS]),
        u),
      );
    function v(e) {
      return h.has(e);
    }
    function S(e) {
      return y.has(e);
    }
    function R(e, t) {
      var n, r;
      return (
        !!((n = C.get(t)) != null && n.includes(e)) ||
        !!((r = b.get(t)) != null && r.includes(e))
      );
    }
    ((l.BLOCK_DUPLICATE_DEPRECATED_OBJECTIVE_TOOLTIP = m),
      (l.BLOCK_BULK_DUPLICATE_DEPRECATED_OBJECTIVE_TOOLTIP = p),
      (l.BLOCK_DUPLICATE_FOR_BOTTOM_OBJECTIVE_OPTIMIZATION_GOAL_TOOLTIP = _),
      (l.BLOCK_DUPLICATE_FOR_DEPRECATED_OPTIMIZATION_GOAL_TOOLTIP = f),
      (l.BLOCK_CREATE_FOR_DEPRECATED_OPTIMIZATION_GOAL_TOOLTIP = g),
      (l.hasDeprecatedObjective = v),
      (l.hasDeprecatedOptimizationGoal = S),
      (l.hasDeprecatedOptimizationGoalObjectiveCombo = R));
  },
  226,
);
