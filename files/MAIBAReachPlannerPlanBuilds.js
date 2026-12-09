__d(
  "MAIBAReachPlannerPlanBuilds",
  ["MAIBAReachPlannerPlanCreation", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (e || (e = o("react"))).useSyncExternalStore,
      u = 20,
      c = 1e3,
      d = 300,
      m = [],
      p = {},
      _ = new Map(),
      f = new Map(),
      g = new Set(),
      h = new Set(),
      y = new Map(),
      C = 0;
    function b() {
      return ((C += 1), C);
    }
    function v(e) {
      return e == null || typeof e != "object" || Array.isArray(e) ? null : e;
    }
    function S(e) {
      return Array.isArray(e) ? e : [];
    }
    function R(e) {
      return typeof e == "string" && e.trim() !== "" ? e : null;
    }
    function L(e) {
      return typeof e == "number" && Number.isFinite(e) ? e : null;
    }
    function E(e) {
      var t = [];
      for (var n of S(e)) typeof n == "string" && n !== "" && t.push(n);
      return t;
    }
    function k(e) {
      var t = typeof e == "number" ? String(e) : e;
      return typeof t == "string" && /^[1-9][0-9]*$/.test(t) ? t : null;
    }
    function I(e) {
      if (e == null || e.trim() === "") return null;
      try {
        var t = JSON.parse(e);
        return v(t);
      } catch (e) {
        return null;
      }
    }
    var T = "RETURN value from executing ";
    function D(e) {
      var t = e.trim();
      if (!t.startsWith(T)) return t;
      var n = t.indexOf("\n)\n");
      if (n >= 0) return t.slice(n + 3).trim();
      var r = t.indexOf(")\n");
      return r >= 0 ? t.slice(r + 2).trim() : t;
    }
    function x(e) {
      var t,
        n = I(e == null ? null : D(e));
      if (n == null) return null;
      var r = n.result;
      return typeof r == "string" ? I(r) : (t = v(r)) != null ? t : n;
    }
    function $(e) {
      return (e == null ? void 0 : e.toUpperCase()) === "AUCTION"
        ? "AUCTION"
        : "RESERVED";
    }
    function P(e, t) {
      var n,
        r,
        o,
        a,
        i = (n = v(e)) != null ? n : p,
        l = (r = v(t)) != null ? r : p,
        s = function (t) {
          var e;
          return (e = i[t]) != null ? e : l[t];
        };
      return {
        ageMax: L(s("age_max")),
        ageMin: L(s("age_min")),
        budgetDollars: L(s("budget_dollars")),
        countries: E(s("countries")),
        endDate: R(s("end_date")),
        name: R((o = s("ad_set_name")) != null ? o : s("name")),
        reachGoal: L((a = s("reach")) != null ? a : s("reach_goal")),
        startDate: R(s("start_date")),
      };
    }
    function N(e, t, n) {
      var r,
        o,
        a = (r = v(e)) != null ? r : p,
        i = (o = v(t)) != null ? o : p,
        l = function (t) {
          var e;
          return (e = a[t]) != null ? e : i[t];
        };
      return {
        adSets: n,
        buyingType: R(l("buying_type")),
        currency: R(l("currency")),
        name: R(l("name")),
      };
    }
    function M(e) {
      return N(
        e.stated,
        e.using_defaults,
        S(e.ad_sets).map(function (e) {
          var t = v(e);
          return P(
            t == null ? void 0 : t.stated,
            t == null ? void 0 : t.using_defaults,
          );
        }),
      );
    }
    function w(e) {
      return N(
        e,
        null,
        S(e.ad_sets).map(function (e) {
          return P(e, null);
        }),
      );
    }
    function A(e, t) {
      var n, r, o, a, i, l, s;
      return e == null
        ? t
        : {
            ageMax: (n = t.ageMax) != null ? n : e.ageMax,
            ageMin: (r = t.ageMin) != null ? r : e.ageMin,
            budgetDollars: (o = t.budgetDollars) != null ? o : e.budgetDollars,
            countries: t.countries.length > 0 ? t.countries : e.countries,
            endDate: (a = t.endDate) != null ? a : e.endDate,
            name: (i = t.name) != null ? i : e.name,
            reachGoal: (l = t.reachGoal) != null ? l : e.reachGoal,
            startDate: (s = t.startDate) != null ? s : e.startDate,
          };
    }
    function F(e, t) {
      var n, r, o;
      return {
        adSets:
          t.adSets.length > 0
            ? t.adSets.map(function (t, n) {
                return A(e.adSets[n], t);
              })
            : e.adSets,
        buyingType: (n = t.buyingType) != null ? n : e.buyingType,
        currency: (r = t.currency) != null ? r : e.currency,
        name: (o = t.name) != null ? o : e.name,
      };
    }
    function O(e) {
      var t, n, r, o;
      if (e == null) return null;
      var a = D(e),
        i = x(a),
        l =
          (t =
            (n =
              (r = R(i == null ? void 0 : i.error)) != null
                ? r
                : R(
                    (o = v(i == null ? void 0 : i.error)) == null
                      ? void 0
                      : o.message,
                  )) != null
              ? n
              : R(i == null ? void 0 : i.message)) != null
            ? t
            : i == null
              ? R(a)
              : null;
      if (l == null) return null;
      var s = l.startsWith("ERROR during executing ") ? l.indexOf("): ") : -1,
        u = (s >= 0 ? l.slice(s + 3) : l).replace(/^ERROR:\s*/, "").trim();
      return u === "" || u.startsWith("Unexpected error")
        ? null
        : u.slice(0, d);
    }
    function B(e, t) {
      var n = e + ":" + t;
      if (g.has(n)) return !1;
      if ((g.add(n), g.size > c)) {
        var r = g.values().next().value;
        r != null && g.delete(r);
      }
      return !0;
    }
    function W() {
      y.clear();
      for (var e of h) e();
    }
    function q(e) {
      if ((_.delete(e.buildID), _.set(e.buildID, e), _.size > u)) {
        var t = _.keys().next().value;
        t != null && _.delete(t);
      }
      W();
    }
    function U(e, t, n) {
      var r = n != null ? n : null,
        o = null;
      for (var a of _.values()) {
        var i;
        a.businessID === e &&
          (a.status === "draft" || a.status === "failed") &&
          $(a.plan.buyingType) === $(t) &&
          ((i = a.conversationID) != null ? i : null) === r &&
          (o == null || a.sequence > o.sequence) &&
          (o = a);
      }
      return o;
    }
    function V(e) {
      var t = f.get(e);
      return t != null ? _.get(t) : null;
    }
    function H(e, t) {
      var n;
      if (t != null) {
        var r = (n = V(e)) != null ? n : _.get(e);
        r == null ||
          r.conversationID != null ||
          q(babelHelpers.extends({}, r, { conversationID: t }));
      }
    }
    function G(e, t, n, r) {
      var o, a, i;
      if (B(e, "preview")) {
        var l = M(n),
          s = (o = V(e)) != null ? o : U(t, l.buyingType, r);
        q({
          buildID: (a = s == null ? void 0 : s.buildID) != null ? a : e,
          businessID: t,
          conversationID:
            (i = r != null ? r : s == null ? void 0 : s.conversationID) != null
              ? i
              : null,
          failureMessage: null,
          plan: l,
          planID: null,
          sequence: b(),
          status: "draft",
        });
      }
    }
    function z(e, t, n, r) {
      var o, a;
      if (B(e, "proposal")) {
        var i = w(n),
          l = U(t, i.buyingType, r),
          s = (o = l == null ? void 0 : l.buildID) != null ? o : e;
        (f.set(e, s),
          q({
            buildID: s,
            businessID: t,
            conversationID:
              (a = r != null ? r : l == null ? void 0 : l.conversationID) !=
              null
                ? a
                : null,
            failureMessage: null,
            plan: i,
            planID: null,
            sequence: b(),
            status: "draft",
          }));
      }
    }
    function j(e, t) {
      var n = V(e);
      n == null ||
        n.status !== "draft" ||
        !B(e, "finish") ||
        q(
          babelHelpers.extends({}, n, {
            failureMessage: O(t),
            status: "failed",
          }),
        );
    }
    function K(e, t, n, r) {
      var o, a;
      if (!f.has(e)) {
        var i = w(n),
          l = U(t, i.buyingType, r),
          s = (o = l == null ? void 0 : l.buildID) != null ? o : e;
        (f.set(e, s),
          q({
            buildID: s,
            businessID: t,
            conversationID:
              (a = r != null ? r : l == null ? void 0 : l.conversationID) !=
              null
                ? a
                : null,
            failureMessage: null,
            plan: l != null ? F(l.plan, i) : i,
            planID: null,
            sequence: b(),
            status: "building",
          }));
      }
    }
    function Q(e, t, n) {
      var r = V(e);
      if (!(r == null || !B(e, "finish"))) {
        var a = t == null ? null : D(t),
          i =
            n || a == null
              ? null
              : o(
                  "MAIBAReachPlannerPlanCreation",
                ).parseMAIBAReachPlannerCreatedPlan(a),
          l = i != null ? x(a) : null;
        if (i != null && l != null) {
          q(
            babelHelpers.extends({}, r, {
              businessID: i.businessID,
              plan: F(r.plan, w(l)),
              planID: i.planID,
              status: "created",
            }),
          );
          return;
        }
        q(
          babelHelpers.extends({}, r, {
            failureMessage: O(t),
            status: "failed",
          }),
        );
      }
    }
    function X(e) {
      var t = e.args,
        n = e.conversationID,
        r = e.isCompleted,
        o = e.isFailed,
        a = e.result,
        i = e.toolCallID,
        l = I(t),
        s = k(l == null ? void 0 : l.business_id);
      if (!(i === "" || l == null || s == null)) {
        H(i, n);
        var u = R(l.confirmation_token) != null;
        if (!r && !o) {
          u ? K(i, s, l, n) : z(i, s, l, n);
          return;
        }
        if (o && !u) {
          j(i, a);
          return;
        }
        if (!(!o && a == null)) {
          var c = o ? null : x(a),
            d =
              (c == null ? void 0 : c.confirmation_required) === !0 ||
              (c == null ? void 0 : c.requires_confirmation) === !0
                ? v(c == null ? void 0 : c.preview)
                : null;
          if (d != null) {
            G(i, s, d, n);
            return;
          }
          u && (K(i, s, l, n), Q(i, a, o));
        }
      }
    }
    function Y(e) {
      _.delete(e) && W();
    }
    function J(e) {
      return (
        h.add(e),
        function () {
          h.delete(e);
        }
      );
    }
    function Z(e) {
      if (e == null) return m;
      var t = y.get(e);
      if (t != null) return t;
      var n = Array.from(_.values())
          .filter(function (t) {
            return t.businessID === e;
          })
          .sort(function (e, t) {
            return t.sequence - e.sequence;
          }),
        r = n.length > 0 ? n : m;
      return (y.set(e, r), r);
    }
    function ee(e) {
      var t = e != null ? String(e) : null,
        n = function () {
          return Z(t);
        };
      return s(J, n, n);
    }
    function te() {
      (_.clear(), f.clear(), g.clear(), (C = 0), W());
    }
    ((l.announceMAIBAReachPlannerPlanBuildToolCall = X),
      (l.dismissMAIBAReachPlannerPlanBuild = Y),
      (l.useMAIBAReachPlannerPlanBuilds = ee),
      (l.resetMAIBAReachPlannerPlanBuildsForTesting = te));
  },
  98,
);
