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
      u = "",
      c = new Map(),
      d = new Map(),
      m = new Set(),
      p = new Map();
    function _(t, n) {
      e.set(t, n);
    }
    function f(e, t) {
      var n,
        r = (n = s.get(e.apply)) != null ? n : new Set();
      ((t.length > 0 ? t : [u]).forEach(function (e) {
        return r.add(e);
      }),
        s.set(e.apply, r));
    }
    function g(e, t) {
      var n = s.get(e.apply);
      return (
        n != null &&
        (n.has(u) ||
          t.some(function (e) {
            return n.has(e);
          }))
      );
    }
    function h(t) {
      var n = e.get(t);
      return (n == null ? void 0 : n.action) === "apply" ? n : null;
    }
    function y(t) {
      return e.has(t.apply) || e.has(t.undo);
    }
    function C(e, t) {
      var n = c.get(e);
      return (n == null && c.set(e, t), (n != null ? n : t) === t);
    }
    function b(e, t) {
      var n = c.get(e);
      return n != null && n !== t;
    }
    function v(e, t) {
      (d.set(e, t),
        m.forEach(function (e) {
          return e();
        }));
    }
    function S(e) {
      return d.get(e);
    }
    function R(e) {
      return (
        m.add(e),
        function () {
          m.delete(e);
        }
      );
    }
    function L() {
      (p.clear(), e.clear(), s.clear(), c.clear(), d.clear());
    }
    function E(e) {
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
        D.add(e),
        function () {
          (a(), t(), D.delete(e));
        }
      );
    }
    function k(e) {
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
    function I(e) {
      var t = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway(),
        n = t.status === "OK" ? t.gateway.isShimmering : null;
      return (
        n != null &&
        e.some(function (e) {
          return n(e);
        })
      );
    }
    function T(e, t) {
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
    var D = new Set();
    function x(e, t, n, r) {
      var o;
      (p.set(t, {
        form: e,
        sideEffectBudgetToMinor:
          r === void 0
            ? (o = p.get(t)) == null
              ? void 0
              : o.sideEffectBudgetToMinor
            : r,
        snapshot: n,
      }),
        D.forEach(function (e) {
          return e();
        }));
    }
    function $(e) {
      return e.status !== "refused" &&
        e.field === "goal" &&
        e.budgetSideEffect != null
        ? e.budgetSideEffect.toMinor
        : null;
    }
    function P(e) {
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
    function N(e, t) {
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
    function M(e, t) {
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
    var w = new Set([
      "hasSimilarAdvertiserBudgetRecommendationFetchSucceeded",
      "similarAdvertiserBudget",
      "similarAdvertiserConversion",
      "zeroOutcomesBudget",
    ]);
    function A(e) {
      return Object.fromEntries(
        Object.entries(e).filter(function (e) {
          var t = e[0];
          return !w.has(t);
        }),
      );
    }
    function F(e, t, n) {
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
      var i = JSON.stringify(A(a));
      if (JSON.stringify(A(e.spec)) === i) return !0;
      if (n == null || N(e.spec, P(e.spec)) !== n || N(a, P(a)) === n)
        return !1;
      var l = M(e.spec, a);
      return l != null && JSON.stringify(A(l)) === i;
    }
    function O(e, t) {
      var n = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway(),
        a = n.status === "OK" && n.gateway.form === e ? n.gateway : null;
      if (a == null) return !1;
      try {
        var i = a.getSanitizedSpec();
        return i == null ? !1 : (x(e, t, JSON.stringify(i)), !0);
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
    function B(e, t) {
      var n = p.get(t);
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
        : !F(i, n.snapshot, n.sideEffectBudgetToMinor);
    }
    function W(e) {
      var t = p.get(e);
      return t == null ? !1 : B(t.form, e);
    }
    function q(e, t) {
      var n = window.setTimeout(e, t);
      return function () {
        return window.clearTimeout(n);
      };
    }
    var U = 250,
      V = 3e3;
    function H(e, t, n, a) {
      n === void 0 && (n = q);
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
          _ = r("emptyFunction"),
          f = function () {
            d || ((d = !0), m(), p(), _(), c() && x(e, t, s, a));
          },
          g = function () {
            ((s = u()), f());
          };
        ((m = n(g, U)),
          (p = n(function () {
            ((s = u()), f());
          }, V)),
          (_ = l.subscribe(function () {
            if (!c()) {
              f();
              return;
            }
            ((s = u()), m(), (m = n(g, U)));
          })));
      }
    }
    function G(t, n, r) {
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
    ((l.rememberLWIFormProposalResult = _),
      (l.markLWIFormProposalDismissed = f),
      (l.wasLWIFormProposalDismissed = g),
      (l.getRememberedLWIFormProposalApply = h),
      (l.wasLWIFormProposalHandled = y),
      (l.claimLWIDirectProposal = C),
      (l.isLWIDirectProposalClaimedByAnother = b),
      (l.rememberLWIDirectFallback = v),
      (l.getLWIDirectFallback = S),
      (l.subscribeToLWIDirectFallbacks = R),
      (l.resetLWIFormProposalResultsForTest = L),
      (l.subscribeToLWIFormProposalForm = E),
      (l.subscribeToLWIFormShimmer = k),
      (l.isLWIFormShimmering = I),
      (l.readLWIFormProposalForm = T),
      (l.rememberLWIFormApplySnapshot = x),
      (l.getLWIApplySideEffectBudgetToMinor = $),
      (l.refreshLWIFormApplySnapshot = O),
      (l.isLWIFormDirtySinceApply = B),
      (l.isLWIApplySnapshotDirty = W),
      (l.captureLWIFormApplySnapshot = H),
      (l.getStoredLWIFormProposalResult = G));
  },
  98,
);
