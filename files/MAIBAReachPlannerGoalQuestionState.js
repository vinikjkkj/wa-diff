__d(
  "MAIBAReachPlannerGoalQuestionState",
  ["WebStorage", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = (s || (s = o("react"))).useSyncExternalStore,
      c = { askedConversationIDs: [], lastClosedDay: null },
      d = "campaign_planner_v2_agent_goal_question",
      m = 50,
      p = new Map(),
      _ = new Map(),
      f = new Set();
    function g(e) {
      var t = new Date(e),
        n = String(t.getMonth() + 1).padStart(2, "0"),
        r = String(t.getDate()).padStart(2, "0");
      return t.getFullYear() + "-" + n + "-" + r;
    }
    function h(e, t) {
      if (e == null) return c;
      try {
        var n = JSON.parse(e);
        if (
          n == null ||
          typeof n != "object" ||
          Array.isArray(n) ||
          n.viewerID !== t
        )
          return c;
        var r = n.askedConversationIDs,
          o = n.lastClosedDay;
        return {
          askedConversationIDs: Array.isArray(r)
            ? r.filter(function (e) {
                return typeof e == "string";
              })
            : [],
          lastClosedDay: typeof o == "string" ? o : null,
        };
      } catch (e) {
        return c;
      }
    }
    function y(t) {
      var n = p.get(t);
      if (n != null) return n;
      var o = (e || (e = r("WebStorage"))).getLocalStorage(),
        a = h(o == null ? void 0 : o.getItem(d), t);
      return (p.set(t, a), a);
    }
    function C(t, n) {
      (p.set(t, n),
        (e || (e = r("WebStorage"))).setItemGuarded(
          e.getLocalStorage(),
          d,
          JSON.stringify(babelHelpers.extends({}, n, { viewerID: t })),
        ));
      for (var o of f) o();
    }
    function b(e, t, n) {
      var r = _.get(t);
      if (r != null) return r === n;
      var o = y(e);
      return o.askedConversationIDs.includes(t)
        ? !1
        : (_.set(t, n),
          C(
            e,
            babelHelpers.extends({}, o, {
              askedConversationIDs: []
                .concat(o.askedConversationIDs, [t])
                .slice(-m),
            }),
          ),
          !0);
    }
    function v(e, t) {
      C(e, babelHelpers.extends({}, y(e), { lastClosedDay: g(t) }));
    }
    function S(e) {
      return (
        f.add(e),
        function () {
          f.delete(e);
        }
      );
    }
    function R(e) {
      var t = function () {
        return y(e);
      };
      return u(S, t, t);
    }
    function L() {
      (p.clear(), _.clear());
      for (var e of f) e();
    }
    ((l.EMPTY_MAIBA_REACH_PLANNER_GOAL_QUESTION_MEMORY = c),
      (l.getMAIBAReachPlannerGoalQuestionLocalDay = g),
      (l.parseMAIBAReachPlannerGoalQuestionMemory = h),
      (l.claimMAIBAReachPlannerGoalQuestion = b),
      (l.closeMAIBAReachPlannerGoalQuestion = v),
      (l.useMAIBAReachPlannerGoalQuestionMemory = R),
      (l.resetMAIBAReachPlannerGoalQuestionStateForTesting = L));
  },
  98,
);
