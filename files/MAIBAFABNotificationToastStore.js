__d(
  "MAIBAFABNotificationToastStore",
  ["JSResource", "MAIBAFabIssueTypes", "stripMAIBAEntityTags"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "Promo",
      s = "ProactivePromo",
      u = "Recommendation",
      c = "ASASupportIntentDoRAActive",
      d = "ASASupportIntentDoRAPayment",
      m = "ASAProactiveOnlineOffer";
    function p(e) {
      return e === c || e === d;
    }
    function _(e) {
      return e === m;
    }
    var f = r("JSResource")("MAIBAFabToastPageRules").__setRef(
      "MAIBAFABNotificationToastStore",
    );
    function g(e) {
      var t = f.getModuleIfRequired();
      return t == null ? !_(e) : t.isMAIBAFabToastTypeAllowedOnCurrentPage(e);
    }
    var h = new Set([
      "aymt_account_unsettled_tip_v2",
      "aymt_maiba_fab_account_issue_tip",
      "aymt_risk_disabled_ad_account_tip",
      "aymt_risk_disabled_ad_account_tip_v2",
    ]);
    function y(e) {
      return e != null && h.has(e);
    }
    function C(e, t) {
      return e === "aymt_maiba_fab_cmo_tip" && t != null;
    }
    function b(t) {
      return t === e || t === d;
    }
    function v(e) {
      return e === u;
    }
    var S = "HIDDEN_FOR_FAB",
      R = 5,
      L = [],
      E = new WeakMap(),
      k = new Set(),
      I = new Set(),
      T = null;
    function D() {
      T != null && (window.clearTimeout(T), (T = null));
      var e = null;
      for (var t of L) {
        var n = E.get(t);
        n != null && (e == null || n < e) && (e = n);
      }
      e != null &&
        (T = window.setTimeout(
          function () {
            ((T = null), Z(Date.now()), x());
          },
          Math.max(0, e - Date.now()),
        ));
    }
    function x() {
      (N(), D());
      for (var e of k) e();
    }
    var $ = new Map(),
      P = new Map();
    function N() {
      for (var e of P.keys()) L.includes(e) || P.delete(e);
    }
    var M = new Map();
    function w(e, t) {
      for (var n of M) {
        var r = n[0],
          o = n[1];
        o <= t && M.delete(r);
      }
      return e.toastId != null && M.has(e.toastId);
    }
    function A(e, t) {
      if (
        !(!_(e.toastType) || !L.includes(e)) &&
        (P.has(e) || P.set(e, t), e.toastId != null)
      ) {
        var n;
        M.set(e.toastId, (n = E.get(e)) != null ? n : 0);
      }
    }
    function F(e, t) {
      var n = P.get(e);
      return n != null && n !== t;
    }
    function O(e, t) {
      return (
        $.set(e, t),
        x(),
        function () {
          ($.delete(e),
            (L = L.filter(function (t) {
              return P.get(t) !== e;
            })),
            x());
        }
      );
    }
    function B(e) {
      for (var t of $.keys()) if (t(e)) return !0;
      return !1;
    }
    function W(e) {
      for (var t of I) t(e);
    }
    function q(e) {
      var t, n;
      return (
        ((t = e.toastId) != null ? t : "") +
        ":" +
        e.externalConversationId +
        ":" +
        ((n = e.botResponseId) != null ? n : "")
      );
    }
    var U = null,
      V = null,
      H = null;
    function G(e) {
      return U === e ? !1 : ((U = e), !0);
    }
    function z(e) {
      return V === e ? H : null;
    }
    function j(e, t) {
      L.some(function (t) {
        return q(t) === e;
      }) && ((V = e), (H = t));
    }
    function K(e) {
      if (
        !(e.threadStatus === S && !v(e.toastType)) &&
        !(
          e.isIssue === !0 &&
          (e.snippet.includes("<suppress-notification>") ||
            r("stripMAIBAEntityTags")(e.snippet).trim() === "")
        )
      ) {
        if (_(e.toastType)) {
          var t;
          (t = f.getModuleIfRequired()) == null || t.admitMAIBAFabOffer(e, Q);
          return;
        }
        Q(e);
      }
    }
    function Q(e) {
      var t = Date.now(),
        n = _(e.toastType),
        r = e.expiresAtMs;
      if (!((n && r == null) || (r != null && r <= t) || (n && w(e, t)))) {
        var o = Z(t);
        if (
          (e.toastId != null &&
            L.some(function (t) {
              return t.toastId === e.toastId;
            })) ||
          L.filter(function (t) {
            return Y(t, e);
          }).length >= R
        ) {
          o && x();
          return;
        }
        (r != null && E.set(e, r), (L = [].concat(L, [e])), x(), W(e));
      }
    }
    function X(e) {
      var t = e != null ? e : ne();
      if (t != null) {
        var n = L.indexOf(t);
        if (n !== -1) {
          L = [].concat(L.slice(0, n), L.slice(n + 1));
          var r = q(t);
          (U === r && (U = null),
            V === r && ((V = null), (H = null)),
            Z(Date.now()),
            x());
        }
      }
    }
    function Y(e, t) {
      return (
        (e.isIssue === !0) == (t.isIssue === !0) &&
        (e.isOrdinaryMBSNotification === !0) ==
          (t.isOrdinaryMBSNotification === !0) &&
        _(e.toastType) === _(t.toastType)
      );
    }
    function J(e, t) {
      var n = E.get(e);
      return n != null && n <= t;
    }
    function Z(e) {
      var t = L.filter(function (t) {
        return !J(t, e);
      });
      return t.length === L.length ? !1 : ((L = t), !0);
    }
    function ee(e, t) {
      return (
        e.isIssue !== !0 &&
        (t === void 0 || e.adAccountId == null || e.adAccountId === t)
      );
    }
    function te(e, t, n, r) {
      return (
        ee(e, n) &&
        !J(e, r) &&
        g(e.toastType) &&
        (t == null ? !_(e.toastType) : t(e) && !F(e, t))
      );
    }
    function ne(e, t) {
      var n,
        r = Date.now();
      return (n = L.find(function (n) {
        return te(n, e, t, r);
      })) != null
        ? n
        : null;
    }
    function re(e) {
      if (!$.has(e)) return !0;
      var t = !0;
      for (var n of $) {
        var r = n[0],
          o = n[1];
        if (r === e) {
          t = !1;
          continue;
        }
        var a = ne(r, o);
        if (a != null && (t || !_(a.toastType))) return !0;
      }
      return !1;
    }
    function oe(e, t) {
      var n,
        r = L.filter(function (t) {
          return (
            t.isIssue === !0 &&
            (e == null ||
              t.adAccountId === e ||
              o("MAIBAFabIssueTypes").isMAIBAFabAccountWideIssueType(
                t.toastType,
              ))
          );
        });
      return t != null && r.includes(t)
        ? t
        : (n = r.sort(function (e, t) {
              var n,
                r,
                o,
                a,
                i =
                  ((n = t.activityTimestampMs) != null ? n : 0) -
                  ((r = e.activityTimestampMs) != null ? r : 0),
                l = (o = e.toastId) != null ? o : "",
                s = (a = t.toastId) != null ? a : "";
              return i || l.length - s.length || (l < s ? -1 : l > s ? 1 : 0);
            })[0]) != null
          ? n
          : null;
    }
    function ae(e) {
      ((L = L.filter(function (t) {
        return (
          t.isIssue !== !0 ||
          (e != null &&
            t.adAccountId !== e &&
            !o("MAIBAFabIssueTypes").isMAIBAFabAccountWideIssueType(
              t.toastType,
            ))
        );
      })),
        x());
    }
    function ie(e, t) {
      var n = Date.now();
      return L.filter(function (r) {
        return te(r, e, t, n);
      }).length;
    }
    function le(e) {
      return (
        k.add(e),
        function () {
          k.delete(e);
        }
      );
    }
    function se(e) {
      return (
        I.add(e),
        function () {
          I.delete(e);
        }
      );
    }
    var ue = new Set();
    function ce(e) {
      if (!(e.threadStatus === S && !v(e.toastType))) for (var t of ue) t(e);
    }
    function de(e) {
      return (
        ue.add(e),
        function () {
          ue.delete(e);
        }
      );
    }
    ((l.PROMO_TOAST_TYPE = e),
      (l.PROACTIVE_PROMO_TOAST_TYPE = s),
      (l.RECOMMENDATION_TOAST_TYPE = u),
      (l.ASA_SUPPORT_INTENT_DORA_ACTIVE_TOAST_TYPE = c),
      (l.ASA_SUPPORT_INTENT_DORA_PAYMENT_TOAST_TYPE = d),
      (l.ASA_PROACTIVE_ONLINE_OFFER_TOAST_TYPE = m),
      (l.isSupportIntentDoRAToastType = p),
      (l.isProactiveOnlineOfferToastType = _),
      (l.isMAIBAFabToastTypeAllowedOnCurrentPage = g),
      (l.isIssueOnlyMAIBAFabTipID = y),
      (l.isMAIBAMBSAsyncTaskResult = C),
      (l.isPromoToastType = b),
      (l.isActivateOnClickToastType = v),
      (l.HIDDEN_FOR_FAB_THREAD_STATUS = S),
      (l.markMAIBAFABOfferDisplayed = A),
      (l.registerMAIBAFABNotificationToastConsumer = O),
      (l.hasMAIBAFABNotificationToastConsumer = B),
      (l.getMAIBAFABNotificationToastKey = q),
      (l.markToastImpressionLogged = G),
      (l.getPersistedToastRemainingMs = z),
      (l.persistToastRemainingMs = j),
      (l.showMAIBAFABNotificationToast = K),
      (l.dismissMAIBAFABNotificationToast = X),
      (l.getMAIBAFABNotificationToast = ne),
      (l.shouldMAIBAFABOfferRendererWait = re),
      (l.getMAIBAFABIssueToast = oe),
      (l.clearMAIBAFABIssueToasts = ae),
      (l.getMAIBAFABNotificationToastCount = ie),
      (l.subscribeMAIBAFABNotificationToast = le),
      (l.subscribeMAIBAFABNotificationToastEnqueued = se),
      (l.announceMAIBAMessageWhileHidden = ce),
      (l.subscribeMAIBAMessageWhileHidden = de));
  },
  98,
);
