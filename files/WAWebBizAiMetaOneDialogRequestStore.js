__d(
  "WAWebBizAiMetaOneDialogRequestStore",
  ["react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (e || (e = o("react"))).useSyncExternalStore,
      u = 0,
      c = null,
      d = new Set();
    function m(e, t, n, r, o, a, i) {
      var l = e == null ? "biz-ai-thread" : "meta-one";
      _({
        destination: e,
        sessionId: t,
        requiresFreeBizAiPlan: !0,
        handoffOrigin: i != null ? i : typeof o == "string" ? o : l,
        onFailure: n,
        onBeforeOpen: r,
        onOpen: typeof o == "function" ? o : void 0,
        onReplaced: a,
      });
    }
    function p(e, t, n, r, o) {
      var a, i, l, s;
      n === void 0 && (n = null);
      var u = n != null && typeof n == "object" ? n : null;
      _({
        destination:
          typeof n == "string"
            ? n
            : (a = u == null ? void 0 : u.destination) != null
              ? a
              : null,
        sessionId: e,
        requiresFreeBizAiPlan: !1,
        handoffOrigin:
          (i = u == null ? void 0 : u.origin) != null ? i : "meta-one",
        quickPromotionId: u == null ? void 0 : u.quickPromotionId,
        purchaseParams: u == null ? void 0 : u.purchaseParams,
        onFailure: t,
        onBeforeOpen: (l = u == null ? void 0 : u.onBeforeOpen) != null ? l : r,
        onOpen: (s = u == null ? void 0 : u.onOpen) != null ? s : o,
      });
    }
    function _(e) {
      var t = c;
      ((u += 1),
        (c = babelHelpers.extends({}, e, { id: u, opened: !1 })),
        t != null && !t.opened && (t.onReplaced == null || t.onReplaced()),
        d.forEach(function (e) {
          return e();
        }));
    }
    function f(e, t) {
      var n = c;
      return n == null || n.id !== e || n.opened
        ? !1
        : ((c = babelHelpers.extends({}, n, { opened: !0, purchaseRoute: t })),
          d.forEach(function (e) {
            return e();
          }),
          !0);
    }
    function g(e) {
      var t = c;
      if (!(t == null || t.id !== e)) {
        var n = t.onFailure;
        (h(e), n == null || n());
      }
    }
    function h(e) {
      var t;
      ((t = c) == null ? void 0 : t.id) === e &&
        ((c = null),
        d.forEach(function (e) {
          return e();
        }));
    }
    function y() {
      return s(C, b);
    }
    function C(e) {
      return (
        d.add(e),
        function () {
          d.delete(e);
        }
      );
    }
    function b() {
      return c;
    }
    function v(e) {
      var t;
      return ((t = c) == null ? void 0 : t.id) === e;
    }
    ((l.requestMetaOneDialog = m),
      (l.requestMetaOneDialogForAnyBusiness = p),
      (l.claimMetaOneDialogRequest = f),
      (l.failMetaOneDialogRequest = g),
      (l.clearMetaOneDialogRequest = h),
      (l.useMetaOneDialogRequest = y),
      (l.isMetaOneDialogRequestCurrent = v));
  },
  98,
);
