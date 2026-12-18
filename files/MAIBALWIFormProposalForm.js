__d(
  "MAIBALWIFormProposalForm",
  [
    "Currency",
    "FBLogger",
    "LWIMAIBAFormGateway",
    "emptyFunction",
    "getErrorSafe",
    "parseLWIFormProposal",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Map(),
      s = new Map(),
      u = new Map(),
      c = "",
      d = new Map(),
      m = new Map(),
      p = new Set(),
      _ = new Set(),
      f = new Map();
    function g(t, n) {
      e.set(t, n);
    }
    function h(e, t) {
      var n,
        r = (n = u.get(e.apply)) != null ? n : new Set();
      ((t.length > 0 ? t : [c]).forEach(function (e) {
        return r.add(e);
      }),
        u.set(e.apply, r));
    }
    function y(e, t) {
      var n = u.get(e.apply);
      return (
        n != null &&
        (n.has(c) ||
          t.some(function (e) {
            return n.has(e);
          }))
      );
    }
    function C(t) {
      var n = e.get(t);
      return (n == null ? void 0 : n.action) === "apply" ? n : null;
    }
    function b(t) {
      return e.has(t.apply) || e.has(t.undo);
    }
    function v(e, t) {
      var n = d.get(e);
      return (n == null && d.set(e, t), (n != null ? n : t) === t);
    }
    function S(e, t) {
      var n = d.get(e);
      return n != null && n !== t;
    }
    function R(e, t) {
      (m.set(e, t),
        p.forEach(function (e) {
          return e();
        }));
    }
    function L(e) {
      return m.get(e);
    }
    function E(e) {
      return (
        p.add(e),
        function () {
          p.delete(e);
        }
      );
    }
    function k() {
      (_.forEach(function (e) {
        return e();
      }),
        f.clear(),
        e.clear(),
        u.clear(),
        d.clear(),
        m.clear(),
        s.clear());
    }
    function I(e) {
      var t = r("emptyFunction"),
        n = function () {
          t();
          var n = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway();
          t = n.status === "OK" ? n.gateway.subscribe(e) : r("emptyFunction");
        };
      n();
      var a = o("LWIMAIBAFormGateway").subscribeToLWIMAIBAFormGateways(
        function () {
          (n(), e());
        },
      );
      return (
        M.add(e),
        function () {
          (a(), t(), M.delete(e));
        }
      );
    }
    function T(e) {
      var t = r("emptyFunction"),
        n = function () {
          var n;
          t();
          var a = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway();
          t =
            a.status === "OK" &&
            (n =
              a.gateway.subscribeToShimmer == null
                ? void 0
                : a.gateway.subscribeToShimmer(e)) != null
              ? n
              : r("emptyFunction");
        };
      n();
      var a = o("LWIMAIBAFormGateway").subscribeToLWIMAIBAFormGateways(
        function () {
          (n(), e());
        },
      );
      return function () {
        (a(), t());
      };
    }
    function D(e) {
      var t = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway(),
        n = t.status === "OK" ? t.gateway.isShimmering : null;
      return (
        n != null &&
        e.some(function (e) {
          return n(e);
        })
      );
    }
    function x(e, t) {
      var n,
        r = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway(),
        a = r.status === "OK" ? r.gateway : null;
      if (a == null || a.applyCommand == null) return "";
      var i = { reason: "STALE_FORM", status: "refused" };
      a.form === e &&
        (i =
          t == null
            ? { reason: "INVALID_COMMAND", status: "refused" }
            : a.previewCommand == null
              ? void 0
              : a.previewCommand(t.field, t));
      var l =
        ((n = i) == null ? void 0 : n.status) === "refused" ? i.reason : null;
      return l === "CONTROL_DIRTY" || l === "STALE_VALUE"
        ? "null"
        : JSON.stringify(i != null ? i : null);
    }
    var $ = new Set(["audience_custom", "cta", "goal"]);
    function P(e, t, n) {
      var r,
        o = t + "|" + n,
        a = e == null ? void 0 : e(t, n);
      return (
        a != null && s.set(o, a),
        (r = a != null ? a : s.get(o)) != null ? r : null
      );
    }
    function N(e, t, n) {
      if (!$.has(e)) return "";
      var r = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway(),
        a = r.status === "OK" ? r.gateway.getValueName : null;
      return JSON.stringify({ from: P(a, e, t), to: P(a, e, n) });
    }
    var M = new Set();
    function w(e, t, n, r) {
      var o;
      (f.set(t, {
        form: e,
        sideEffectBudgetToMinor:
          r === void 0
            ? (o = f.get(t)) == null
              ? void 0
              : o.sideEffectBudgetToMinor
            : r,
        snapshot: n,
      }),
        M.forEach(function (e) {
          return e();
        }));
    }
    function A(e) {
      return e.status !== "refused" &&
        e.field === "goal" &&
        e.budgetSideEffect != null
        ? e.budgetSideEffect.toMinor
        : null;
    }
    function F(e) {
      var t = e.adAccountData;
      return o("Currency").getOffset(
        t != null &&
          typeof t == "object" &&
          !Array.isArray(t) &&
          typeof t.currency == "string"
          ? t.currency
          : "",
      );
    }
    function O(e, t) {
      var n = e.budgetData;
      if (n == null || typeof n != "object" || Array.isArray(n)) return null;
      var r = n.budget_minor;
      if (typeof r == "number" && Number.isInteger(r)) return r;
      var a = n.budget;
      return a == null || typeof a != "object" || Array.isArray(a)
        ? null
        : typeof a.amount == "string"
          ? o("parseLWIFormProposal").toLWIMinorUnits(a.amount, t)
          : null;
    }
    function B(e, t) {
      var n = e.budgetData,
        r = t.budgetData;
      if (
        n == null ||
        typeof n != "object" ||
        Array.isArray(n) ||
        r == null ||
        typeof r != "object" ||
        Array.isArray(r)
      )
        return null;
      var o = n.budget_minor,
        a = r.budget_minor;
      if (
        typeof o == "number" &&
        Number.isInteger(o) &&
        typeof a == "number" &&
        Number.isInteger(a)
      )
        return babelHelpers.extends({}, e, {
          budgetData: babelHelpers.extends({}, n, { budget_minor: a }),
        });
      var i = n.budget,
        l = r.budget;
      return i == null ||
        typeof i != "object" ||
        Array.isArray(i) ||
        typeof i.amount != "string" ||
        l == null ||
        typeof l != "object" ||
        Array.isArray(l) ||
        typeof l.amount != "string"
        ? null
        : babelHelpers.extends({}, e, {
            budgetData: babelHelpers.extends({}, n, {
              budget: babelHelpers.extends({}, i, { amount: l.amount }),
            }),
          });
    }
    var W = new Set([
      "hasSimilarAdvertiserBudgetRecommendationFetchSucceeded",
      "similarAdvertiserBudget",
      "similarAdvertiserConversion",
      "zeroOutcomesBudget",
    ]);
    function q(e) {
      return Object.fromEntries(
        Object.entries(e).filter(function (e) {
          var t = e[0];
          return !W.has(t);
        }),
      );
    }
    function U(e, t, n) {
      var r, o;
      try {
        o = JSON.parse(t);
      } catch (e) {
        return !1;
      }
      var a = (r = o) == null ? void 0 : r.spec;
      if (
        o == null ||
        e.money !== o.money ||
        a == null ||
        typeof a != "object" ||
        Array.isArray(a)
      )
        return !1;
      var i = JSON.stringify(q(a));
      if (JSON.stringify(q(e.spec)) === i) return !0;
      if (n == null || O(e.spec, F(e.spec)) !== n || O(a, F(a)) === n)
        return !1;
      var l = B(e.spec, a);
      return l != null && JSON.stringify(q(l)) === i;
    }
    function V(e, t) {
      var n = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway(),
        a = n.status === "OK" && n.gateway.form === e ? n.gateway : null;
      if (a == null) return !1;
      try {
        var i = a.getSanitizedSpec();
        return i == null ? !1 : (w(e, t, JSON.stringify(i)), !0);
      } catch (e) {
        return (
          r("FBLogger")("maiba_lwi_form_sync").mustfix(
            "A form snapshot refresh threw %s",
            r("getErrorSafe")(e).name,
          ),
          !1
        );
      }
    }
    function H(e, t) {
      var n = f.get(t);
      if (n == null || n.form !== e) return !1;
      var r = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway(),
        a = r.status === "OK" && r.gateway.form === e ? r.gateway : null;
      if (a == null) return !1;
      var i = null;
      try {
        i = a.getSanitizedSpec();
      } catch (e) {
        return !1;
      }
      return i == null || JSON.stringify(i) === n.snapshot
        ? !1
        : !U(i, n.snapshot, n.sideEffectBudgetToMinor);
    }
    function G(e) {
      var t = f.get(e);
      return t == null ? !1 : H(t.form, e);
    }
    function z(e, t) {
      var n = window.setTimeout(e, t);
      return function () {
        return window.clearTimeout(n);
      };
    }
    var j = 250,
      K = 3e3;
    function Q(e, t, n, a) {
      n === void 0 && (n = z);
      var i = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway(),
        l = i.status === "OK" && i.gateway.form === e ? i.gateway : null;
      if (l != null) {
        var s = "",
          u = function () {
            try {
              var t = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway();
              if (t.status !== "OK" || t.gateway.form !== e) return s;
              var n = t.gateway.getSanitizedSpec();
              s = n == null ? s : JSON.stringify(n);
            } catch (e) {}
            return s;
          },
          c = function () {
            var t = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway();
            return t.status === "OK" && t.gateway.form === e;
          };
        s = u();
        var d = !1,
          m = r("emptyFunction"),
          p = r("emptyFunction"),
          f = r("emptyFunction"),
          g = function () {
            (_.delete(g), m(), p(), f());
          },
          h = function () {
            d || ((d = !0), g(), c() && w(e, t, s, a));
          },
          y = function () {
            ((s = u()), h());
          };
        ((m = n(y, j)),
          (p = n(function () {
            ((s = u()), h());
          }, K)),
          (f = l.subscribe(function () {
            if (!c()) {
              h();
              return;
            }
            ((s = u()), m(), (m = n(y, j)));
          })),
          d || _.add(g));
      }
    }
    function X(t, n, r) {
      var a,
        i = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway(),
        l = i.status === "OK" && i.gateway.form === t ? i.gateway : null,
        s =
          l == null || l.getReceipt == null ? void 0 : l.getReceipt(n, r.undo),
        u =
          l == null || l.getReceipt == null ? void 0 : l.getReceipt(n, r.apply);
      if (s != null) return { action: "undo", isRounded: !1, receipt: s };
      var c = (a = e.get(r.apply)) != null ? a : {},
        d = c.isClamped,
        m = c.isDirect,
        p = c.isRounded;
      return u == null
        ? null
        : {
            action: "apply",
            isClamped: d === !0,
            isDirect: m === !0,
            isRounded: p === !0,
            receipt: u,
          };
    }
    ((l.rememberLWIFormProposalResult = g),
      (l.markLWIFormProposalDismissed = h),
      (l.wasLWIFormProposalDismissed = y),
      (l.getRememberedLWIFormProposalApply = C),
      (l.wasLWIFormProposalHandled = b),
      (l.claimLWIDirectProposal = v),
      (l.isLWIDirectProposalClaimedByAnother = S),
      (l.rememberLWIDirectFallback = R),
      (l.getLWIDirectFallback = L),
      (l.subscribeToLWIDirectFallbacks = E),
      (l.resetLWIFormProposalResultsForTest = k),
      (l.subscribeToLWIFormProposalForm = I),
      (l.subscribeToLWIFormShimmer = T),
      (l.isLWIFormShimmering = D),
      (l.readLWIFormProposalForm = x),
      (l.readLWIFormProposalNames = N),
      (l.rememberLWIFormApplySnapshot = w),
      (l.getLWIApplySideEffectBudgetToMinor = A),
      (l.refreshLWIFormApplySnapshot = V),
      (l.isLWIFormDirtySinceApply = H),
      (l.isLWIApplySnapshotDirty = G),
      (l.captureLWIFormApplySnapshot = Q),
      (l.getStoredLWIFormProposalResult = X));
  },
  98,
);
