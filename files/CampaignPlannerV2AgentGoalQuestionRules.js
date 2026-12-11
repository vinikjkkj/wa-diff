__d(
  "CampaignPlannerV2AgentGoalQuestionRules",
  ["MAIBAReachPlannerGoalQuestionState", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = { enabled: !0 },
      s = "campaign-planner-v2-agent-goal-question-card";
    function u() {
      return e.enabled && r("gkx")("29367") && !r("gkx")("22975");
    }
    var c = 3e4,
      d = 35e3,
      m = 10 * 6e4;
    function p(e, t, n) {
      var r = new Map();
      for (var o of t) {
        var a = e.get(o.buildID);
        r.set(
          o.buildID,
          a != null && a.status === o.status
            ? a
            : { since: n, status: o.status },
        );
      }
      return r;
    }
    function _(e, t, n) {
      var r,
        o,
        a =
          (r = (o = t.get(e.buildID)) == null ? void 0 : o.since) != null
            ? r
            : n;
      return e.status === "created" || e.status === "failed"
        ? a
        : e.status === "draft"
          ? n - a >= m
            ? a + m
            : null
          : e.status === "building"
            ? null
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e.status,
                );
              })();
    }
    function f(e) {
      return e.some(function (e) {
        return e.status === "created";
      })
        ? "build_created"
        : e.some(function (e) {
              return e.status === "failed";
            })
          ? "build_failed"
          : "draft_abandoned";
    }
    function g(e, t, n, r, a) {
      var i, l;
      if (
        (a === void 0 && (a = c),
        n.lastClosedDay ===
          o(
            "MAIBAReachPlannerGoalQuestionState",
          ).getMAIBAReachPlannerGoalQuestionLocalDay(r))
      )
        return null;
      var s = new Map();
      for (var u of e) {
        var d,
          m = u.conversationID;
        if (m != null) {
          var p = (d = s.get(m)) != null ? d : [];
          (p.push(u), s.set(m, p));
        }
      }
      var g = null,
        h = function () {
          var e,
            o = C[0],
            i = C[1];
          if (n.askedConversationIDs.includes(o)) return 0;
          var l = 0,
            s = !1;
          for (var u of i) {
            var c = _(u, t, r);
            if (c == null) {
              s = !0;
              break;
            }
            l = Math.max(l, c);
          }
          if (s || r - l < a) return 0;
          var d = f(i),
            m =
              (e = i
                .filter(function (e) {
                  return d === "build_created"
                    ? e.status === "created"
                    : d === "build_failed"
                      ? e.status === "failed"
                      : d === "draft_abandoned"
                        ? !0
                        : (function () {
                            throw Error(
                              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                d,
                            );
                          })();
                })
                .sort(function (e, t) {
                  return t.sequence - e.sequence;
                })[0]) != null
                ? e
                : i[0];
          (g == null || l > g.settledAt) &&
            (g = {
              question: {
                buildID: m.buildID,
                conversationID: o,
                outcome: d,
                planID: m.status === "created" ? m.planID : null,
              },
              settledAt: l,
            });
        },
        y;
      for (var C of s) y = h();
      return (i = (l = g) == null ? void 0 : l.question) != null ? i : null;
    }
    ((l.AGENT_GOAL_QUESTION_CARD_TEST_ID = s),
      (l.isEligibleForAgentGoalQuestion = u),
      (l.AGENT_GOAL_QUESTION_SETTLE_MS = c),
      (l.AGENT_GOAL_QUESTION_PLANS_LIST_SETTLE_MS = d),
      (l.AGENT_GOAL_QUESTION_ABANDON_MS = m),
      (l.updateAgentBuildStatusSince = p),
      (l.getAgentGoalQuestion = g));
  },
  98,
);
