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
      g = new Map(),
      h = null,
      y = new Set(),
      C = new Set(),
      b = new Map(),
      v = 0;
    function S() {
      return ((v += 1), v);
    }
    function R(e) {
      return e == null || typeof e != "object" || Array.isArray(e) ? null : e;
    }
    function L(e) {
      return Array.isArray(e) ? e : [];
    }
    function E(e) {
      return typeof e == "string" && e.trim() !== "" ? e : null;
    }
    function k(e) {
      return typeof e == "number" && Number.isFinite(e) ? e : null;
    }
    function I(e) {
      var t = [];
      for (var n of L(e)) typeof n == "string" && n !== "" && t.push(n);
      return t;
    }
    function T(e) {
      var t = typeof e == "number" ? String(e) : e;
      return typeof t == "string" && /^[1-9][0-9]*$/.test(t) ? t : null;
    }
    function D(e) {
      if (e == null || e.trim() === "") return null;
      try {
        var t = JSON.parse(e);
        return R(t);
      } catch (e) {
        return null;
      }
    }
    var x = "RETURN value from executing ";
    function $(e) {
      var t = e.trim();
      if (!t.startsWith(x)) return t;
      var n = t.indexOf("\n)\n");
      if (n >= 0) return t.slice(n + 3).trim();
      var r = t.indexOf(")\n");
      return r >= 0 ? t.slice(r + 2).trim() : t;
    }
    function P(e) {
      var t,
        n = D(e == null ? null : $(e));
      if (n == null) return null;
      var r = n.result;
      return typeof r == "string" ? D(r) : (t = R(r)) != null ? t : n;
    }
    function N(e) {
      return (e == null ? void 0 : e.toUpperCase()) === "AUCTION"
        ? "AUCTION"
        : "RESERVED";
    }
    function M(e, t) {
      var n,
        r,
        o,
        a,
        i = (n = R(e)) != null ? n : p,
        l = (r = R(t)) != null ? r : p,
        s = function (t) {
          var e;
          return (e = i[t]) != null ? e : l[t];
        };
      return {
        ageMax: k(s("age_max")),
        ageMin: k(s("age_min")),
        budgetDollars: k(s("budget_dollars")),
        countries: I(s("countries")),
        endDate: E(s("end_date")),
        name: E((o = s("ad_set_name")) != null ? o : s("name")),
        reachGoal: k((a = s("reach")) != null ? a : s("reach_goal")),
        startDate: E(s("start_date")),
      };
    }
    function w(e, t, n) {
      var r,
        o,
        a = (r = R(e)) != null ? r : p,
        i = (o = R(t)) != null ? o : p,
        l = function (t) {
          var e;
          return (e = a[t]) != null ? e : i[t];
        };
      return {
        adSets: n,
        buyingType: E(l("buying_type")),
        currency: E(l("currency")),
        name: E(l("name")),
      };
    }
    function A(e) {
      return w(
        e.stated,
        e.using_defaults,
        L(e.ad_sets).map(function (e) {
          var t = R(e);
          return M(
            t == null ? void 0 : t.stated,
            t == null ? void 0 : t.using_defaults,
          );
        }),
      );
    }
    function F(e) {
      return w(
        e,
        null,
        L(e.ad_sets).map(function (e) {
          return M(e, null);
        }),
      );
    }
    function O(e, t) {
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
    function B(e, t) {
      var n, r, o;
      return {
        adSets:
          t.adSets.length > 0
            ? t.adSets.map(function (t, n) {
                return O(e.adSets[n], t);
              })
            : e.adSets,
        buyingType: (n = t.buyingType) != null ? n : e.buyingType,
        currency: (r = t.currency) != null ? r : e.currency,
        name: (o = t.name) != null ? o : e.name,
      };
    }
    function W(e) {
      var t, n, r, o;
      if (e == null) return null;
      var a = $(e),
        i = P(a),
        l =
          (t =
            (n =
              (r = E(i == null ? void 0 : i.error)) != null
                ? r
                : E(
                    (o = R(i == null ? void 0 : i.error)) == null
                      ? void 0
                      : o.message,
                  )) != null
              ? n
              : E(i == null ? void 0 : i.message)) != null
            ? t
            : i == null
              ? E(a)
              : null;
      if (l == null) return null;
      var s = l.startsWith("ERROR during executing ") ? l.indexOf("): ") : -1,
        u = (s >= 0 ? l.slice(s + 3) : l).replace(/^ERROR:\s*/, "").trim();
      return u === "" || u.startsWith("Unexpected error")
        ? null
        : u.slice(0, d);
    }
    function q(e, t) {
      var n = e + ":" + t;
      if (y.has(n)) return !1;
      if ((y.add(n), y.size > c)) {
        var r = y.values().next().value;
        r != null && y.delete(r);
      }
      return !0;
    }
    function U() {
      b.clear();
      for (var e of C) e();
    }
    function V(e) {
      (_.delete(e.buildID), _.set(e.buildID, e));
      var t = h;
      if (t != null && (g.delete(e.buildID), g.set(e.buildID, t), g.size > u)) {
        var n = g.keys().next().value;
        n != null && g.delete(n);
      }
      if (_.size > u) {
        var r = _.keys().next().value;
        r != null && _.delete(r);
      }
      U();
    }
    function H(e, t, n) {
      var r = n != null ? n : null,
        o = null;
      for (var a of _.values()) {
        var i;
        a.businessID === e &&
          (a.status === "draft" || a.status === "failed") &&
          N(a.plan.buyingType) === N(t) &&
          ((i = a.conversationID) != null ? i : null) === r &&
          (o == null || a.sequence > o.sequence) &&
          (o = a);
      }
      return o;
    }
    function G(e) {
      var t = f.get(e);
      return t != null ? _.get(t) : null;
    }
    function z(e, t) {
      var n;
      if (t != null) {
        var r = (n = G(e)) != null ? n : _.get(e);
        r == null ||
          r.conversationID != null ||
          V(babelHelpers.extends({}, r, { conversationID: t }));
      }
    }
    function j(e, t, n, r) {
      var o, a, i;
      if (q(e, "preview")) {
        var l = A(n),
          s = (o = G(e)) != null ? o : H(t, l.buyingType, r);
        V({
          buildID: (a = s == null ? void 0 : s.buildID) != null ? a : e,
          businessID: t,
          conversationID:
            (i = r != null ? r : s == null ? void 0 : s.conversationID) != null
              ? i
              : null,
          failureMessage: null,
          plan: l,
          planID: null,
          sequence: S(),
          status: "draft",
        });
      }
    }
    function K(e, t, n, r) {
      var o, a;
      if (q(e, "proposal")) {
        var i = F(n),
          l = H(t, i.buyingType, r),
          s = (o = l == null ? void 0 : l.buildID) != null ? o : e;
        (f.set(e, s),
          V({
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
            sequence: S(),
            status: "draft",
          }));
      }
    }
    function Q(e, t) {
      var n = G(e);
      n == null ||
        n.status !== "draft" ||
        !q(e, "finish") ||
        V(
          babelHelpers.extends({}, n, {
            failureMessage: W(t),
            status: "failed",
          }),
        );
    }
    function X(e, t, n, r) {
      var o, a;
      if (!f.has(e)) {
        var i = F(n),
          l = H(t, i.buyingType, r),
          s = (o = l == null ? void 0 : l.buildID) != null ? o : e;
        (f.set(e, s),
          V({
            buildID: s,
            businessID: t,
            conversationID:
              (a = r != null ? r : l == null ? void 0 : l.conversationID) !=
              null
                ? a
                : null,
            failureMessage: null,
            plan: l != null ? B(l.plan, i) : i,
            planID: null,
            sequence: S(),
            status: "building",
          }));
      }
    }
    function Y(e, t, n) {
      var r = G(e);
      if (!(r == null || !q(e, "finish"))) {
        var a = t == null ? null : $(t),
          i =
            n || a == null
              ? null
              : o(
                  "MAIBAReachPlannerPlanCreation",
                ).parseMAIBAReachPlannerCreatedPlan(a),
          l = i != null ? P(a) : null;
        if (i != null && l != null) {
          V(
            babelHelpers.extends({}, r, {
              businessID: i.businessID,
              plan: B(r.plan, F(l)),
              planID: i.planID,
              status: "created",
            }),
          );
          return;
        }
        V(
          babelHelpers.extends({}, r, {
            failureMessage: W(t),
            status: "failed",
          }),
        );
      }
    }
    function J(e) {
      h = e.toolCallID;
      try {
        ee(e);
      } finally {
        h = null;
      }
    }
    function Z(e) {
      return g.get(e);
    }
    function ee(e) {
      var t = e.args,
        n = e.conversationID,
        r = e.isCompleted,
        o = e.isFailed,
        a = e.result,
        i = e.toolCallID,
        l = D(t),
        s = T(l == null ? void 0 : l.business_id);
      if (!(i === "" || l == null || s == null)) {
        z(i, n);
        var u = E(l.confirmation_token) != null;
        if (!r && !o) {
          u ? X(i, s, l, n) : K(i, s, l, n);
          return;
        }
        if (o && !u) {
          Q(i, a);
          return;
        }
        if (!(!o && a == null)) {
          var c = o ? null : P(a),
            d =
              (c == null ? void 0 : c.confirmation_required) === !0 ||
              (c == null ? void 0 : c.requires_confirmation) === !0
                ? R(c == null ? void 0 : c.preview)
                : null;
          if (d != null) {
            j(i, s, d, n);
            return;
          }
          u && (X(i, s, l, n), Y(i, a, o));
        }
      }
    }
    function te(e) {
      _.delete(e) && U();
    }
    function ne(e) {
      return (
        C.add(e),
        function () {
          C.delete(e);
        }
      );
    }
    function re(e) {
      if (e == null) return m;
      var t = b.get(e);
      if (t != null) return t;
      var n = Array.from(_.values())
          .filter(function (t) {
            return t.businessID === e;
          })
          .sort(function (e, t) {
            return t.sequence - e.sequence;
          }),
        r = n.length > 0 ? n : m;
      return (b.set(e, r), r);
    }
    function oe(e) {
      var t = e != null ? String(e) : null,
        n = function () {
          return re(t);
        };
      return s(ne, n, n);
    }
    function ae() {
      (_.clear(), f.clear(), g.clear(), y.clear(), (v = 0), U());
    }
    ((l.announceMAIBAReachPlannerPlanBuildToolCall = J),
      (l.getMAIBAReachPlannerPlanBuildLastToolCallID = Z),
      (l.dismissMAIBAReachPlannerPlanBuild = te),
      (l.useMAIBAReachPlannerPlanBuilds = oe),
      (l.resetMAIBAReachPlannerPlanBuildsForTesting = ae));
  },
  98,
);
