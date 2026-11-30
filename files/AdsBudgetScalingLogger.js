__d(
  "AdsBudgetScalingLogger",
  ["AdsInterfacesLogger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, r) {
      var o,
        a = e === "campaign";
      return (
        (o = {}),
        (o.object_level = e),
        (o.ad_account_id = n),
        (o.campaign_group_id = a ? t : r),
        (o.campaign_id = a ? null : t),
        o
      );
    }
    function s(e) {
      return e != null && e > 0 ? String(e) : "0";
    }
    function u(t, n, o) {
      var a,
        i = n.adAccountId,
        l = n.campaignGroupId,
        s = n.objectId,
        u = n.objectLevel,
        c = babelHelpers.extends(
          {},
          e(u, s, i, l),
          o,
          ((a = {}), (a.sub_event = t), a),
        );
      r("AdsInterfacesLogger").log({ eventName: "budget_scaling", data: c });
    }
    function c(t) {
      var n = t.adAccountId,
        o = t.campaignGroupId,
        a = t.objectId,
        i = t.objectLevel,
        l = e(i, a, n, o);
      ((l.sub_event = "impression"),
        r("AdsInterfacesLogger").logOnce({
          eventName: "budget_scaling",
          data: l,
        }));
    }
    function d(e, t) {
      var n;
      u(
        "toggle",
        e,
        ((n = {}), (n.new_value = t ? "expanded" : "collapsed"), n),
      );
    }
    function m(e, t) {
      var n;
      u("field_edit_extra_budget", e, ((n = {}), (n.new_value = s(t)), n));
    }
    function p(e, t) {
      var n;
      u("field_edit_cost_target", e, ((n = {}), (n.new_value = s(t)), n));
    }
    function _(e, t) {
      var n;
      u("publish", e, ((n = {}), (n.new_value = s(t)), n));
    }
    ((l.logBudgetScalingImpression = c),
      (l.logBudgetScalingToggle = d),
      (l.logBudgetScalingExtraBudgetEdit = m),
      (l.logBudgetScalingCostTargetEdit = p),
      (l.logBudgetScalingPublish = _));
  },
  98,
);
