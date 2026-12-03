__d(
  "MAIBALWIFormProposalForm",
  ["Currency", "LWIMAIBAFormGateway", "emptyFunction", "parseLWIFormProposal"],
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
      return e.has(t.apply) || e.has(t.undo);
    }
    function y(e, t) {
      var n = c.get(e);
      return (n == null && c.set(e, t), (n != null ? n : t) === t);
    }
    function C(e, t) {
      var n = c.get(e);
      return n != null && n !== t;
    }
    function b(e, t) {
      (d.set(e, t),
        m.forEach(function (e) {
          return e();
        }));
    }
    function v(e) {
      return d.get(e);
    }
    function S(e) {
      return (
        m.add(e),
        function () {
          m.delete(e);
        }
      );
    }
    function R() {
      (p.clear(), e.clear(), s.clear(), c.clear(), d.clear());
    }
    function L(e) {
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
      return function () {
        (a(), t());
      };
    }
    function E(e, t) {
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
    function k(e, t, n, r) {
      p.set(t, { form: e, sideEffectBudgetToMinor: r, snapshot: n });
    }
    function I(e) {
      return e.status !== "refused" &&
        e.field === "goal" &&
        e.budgetSideEffect != null
        ? e.budgetSideEffect.toMinor
        : null;
    }
    function T(e) {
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
    function D(e, t) {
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
    function x(e, t) {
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
    var $ = new Set([
      "hasSimilarAdvertiserBudgetRecommendationFetchSucceeded",
      "similarAdvertiserBudget",
      "similarAdvertiserConversion",
      "zeroOutcomesBudget",
    ]);
    function P(e) {
      return Object.fromEntries(
        Object.entries(e).filter(function (e) {
          var t = e[0];
          return !$.has(t);
        }),
      );
    }
    function N(e, t, n) {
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
      var i = JSON.stringify(P(a));
      if (JSON.stringify(P(e.spec)) === i) return !0;
      if (n == null || D(e.spec, T(e.spec)) !== n || D(a, T(a)) === n)
        return !1;
      var l = x(e.spec, a);
      return l != null && JSON.stringify(P(l)) === i;
    }
    function M(e, t) {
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
        : !N(i, n.snapshot, n.sideEffectBudgetToMinor);
    }
    function w(e, t) {
      var n = window.setTimeout(e, t);
      return function () {
        return window.clearTimeout(n);
      };
    }
    var A = 250,
      F = 3e3;
    function O(e, t, n, a) {
      n === void 0 && (n = w);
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
            d || ((d = !0), m(), p(), _(), c() && k(e, t, s, a));
          },
          g = function () {
            ((s = u()), f());
          };
        ((m = n(g, A)),
          (p = n(function () {
            ((s = u()), f());
          }, F)),
          (_ = l.subscribe(function () {
            if (!c()) {
              f();
              return;
            }
            ((s = u()), m(), (m = n(g, A)));
          })));
      }
    }
    function B(t, n, r) {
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
      (l.wasLWIFormProposalHandled = h),
      (l.claimLWIDirectProposal = y),
      (l.isLWIDirectProposalClaimedByAnother = C),
      (l.rememberLWIDirectFallback = b),
      (l.getLWIDirectFallback = v),
      (l.subscribeToLWIDirectFallbacks = S),
      (l.resetLWIFormProposalResultsForTest = R),
      (l.subscribeToLWIFormProposalForm = L),
      (l.readLWIFormProposalForm = E),
      (l.rememberLWIFormApplySnapshot = k),
      (l.getLWIApplySideEffectBudgetToMinor = I),
      (l.isLWIFormDirtySinceApply = M),
      (l.captureLWIFormApplySnapshot = O),
      (l.getStoredLWIFormProposalResult = B));
  },
  98,
);
