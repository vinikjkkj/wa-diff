__d(
  "WAWebFormatMessageHistoryBundleBody",
  [
    "fbt",
    "WALongInt",
    "WAWeb-moment",
    "WAWebBotGroupGatingUtils",
    "WAWebBotProfileCollection",
    "WAWebBotStaticProfiles",
    "WAWebBotUtils",
    "WAWebContactCollection",
    "WAWebFrontendContactGetters",
    "WAWebGroupAgentAuthorName",
    "WAWebGroupHistoryGating",
    "WAWebGroupHistoryMsgData.flow",
    "WAWebL10N",
    "WAWebUserUtils",
    "fbs",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e, t) {
      return u({ author: e.author, metadata: e.groupHistoryBundleMetadata }, t);
    }
    function u(e, t) {
      var n,
        a,
        i,
        l = e.author,
        s = e.metadata,
        u = function (t) {
          return o("WAWebFrontendContactGetters").getDisplayName(t);
        },
        d =
          l != null
            ? o("WAWebContactCollection").ContactCollection.get(l)
            : null,
        m = d ? u(d) : (n = l == null ? void 0 : l.toString()) != null ? n : "";
      if (
        t ===
          o("WAWebGroupHistoryMsgData.flow").MessageHistoryBundleProcessState
            .FAILED ||
        t ===
          o("WAWebGroupHistoryMsgData.flow").MessageHistoryBundleProcessState
            .FAILED_NO_RETRY
      )
        return h(m);
      if (
        t ===
        o("WAWebGroupHistoryMsgData.flow").MessageHistoryBundleProcessState
          .DEDUPED
      )
        return y(m);
      if (
        t ===
          o("WAWebGroupHistoryMsgData.flow").MessageHistoryBundleProcessState
            .DOWNLOADING ||
        t ===
          o("WAWebGroupHistoryMsgData.flow").MessageHistoryBundleProcessState
            .PROCESSING
      )
        return C(m);
      var _ = s == null ? void 0 : s.oldestMessageTimestampInWindow;
      if (s == null || _ == null) return g();
      var f = Intl.DateTimeFormat(r("WAWeb-moment").locale(), {
          month: "short",
          day: "numeric",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit",
        }).format(Number(o("WALongInt").longIntToDecimalString(_)) * 1e3),
        b = (a = s.historyReceivers) != null ? a : [],
        v = b.map(function (e) {
          return O(e, u);
        }),
        S = (i = s.nonHistoryReceivers) != null ? i : [],
        R = F(S, u);
      return l != null && o("WAWebUserUtils").isMeAccount(l)
        ? c({ receiverNames: v, nonHistoryReceiverName: R, timestampString: f })
        : p(m, t, f);
    }
    function c(e) {
      var t = e.nonHistoryReceiverName,
        n = e.receiverNames,
        r = e.timestampString;
      return o("WAWebGroupHistoryGating").isGroupHistoryViewDetailsEnabled()
        ? m(n, t)
        : d({
            receiverNames: n,
            nonHistoryReceiverName: t,
            timestampString: r,
          });
    }
    function d(e) {
      var t = e.nonHistoryReceiverName,
        n = e.receiverNames,
        r = e.timestampString,
        o = n[0] || "";
      if (n.length === 1) return t != null ? E(o, r, t) : b(o, r);
      if (n.length === 2) {
        var a = n[1] || "";
        return t != null ? k(o, a, r, t) : v(o, a, r);
      }
      return t != null
        ? I(o, n.length - 1, r, t)
        : S({
            firstReceiverName: o,
            otherReceiverCount: n.length - 1,
            timestampString: r,
          });
    }
    function m(e, t) {
      var n = e[0] || "";
      if (e.length === 1) return t != null ? $(n, t) : T(n);
      if (e.length === 2) {
        var r = e[1] || "";
        return t != null ? P(n, r, t) : D(n, r);
      }
      var o = e.length - 1;
      return t != null ? N(n, o, t) : x(n, o);
    }
    function p(e, t, n) {
      return o("WAWebGroupHistoryGating").isGroupHistoryViewDetailsEnabled()
        ? f(e, t)
        : _(e, t, n);
    }
    function _(e, t, n) {
      return t ===
        o("WAWebGroupHistoryMsgData.flow").MessageHistoryBundleProcessState
          .INJECTED_PARTIAL
        ? R(e, n)
        : L(e, n);
    }
    function f(e, t) {
      return t ===
        o("WAWebGroupHistoryMsgData.flow").MessageHistoryBundleProcessState
          .INJECTED_PARTIAL
        ? w(e)
        : M(e);
    }
    function g() {
      return s._(/*BTDS*/ "");
    }
    function h(e) {
      return s._(/*BTDS*/ "", [s._param("sender contact name", e)]);
    }
    function y(e) {
      return s._(/*BTDS*/ "", [s._param("sender contact name", e)]);
    }
    function C(e) {
      return s._(/*BTDS*/ "", [s._param("sender contact name", e)]);
    }
    function b(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("name of the group history receiver", e),
        s._param("timestamp", t),
      ]);
    }
    function v(e, t, n) {
      return s._(/*BTDS*/ "", [
        s._param("name of the group history receiver", e),
        s._param("name of the second group history receiver", t),
        s._param("timestamp", n),
      ]);
    }
    function S(e) {
      var t = e.firstReceiverName,
        n = e.otherReceiverCount,
        o = e.timestampString;
      return s._(/*BTDS*/ "", [
        s._plural(n, "number", r("WAWebL10N").n(n)),
        s._param("name of the group history receiver", t),
        s._param("timestamp", o),
      ]);
    }
    function R(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("author name", e),
        s._param("timestamp", t),
      ]);
    }
    function L(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("author name", e),
        s._param("timestamp", t),
      ]);
    }
    function E(e, t, n) {
      return s._(/*BTDS*/ "", [
        s._param("name of the group history receiver", e),
        s._param("timestamp", t),
        s._param("name of the non-history receiver", n),
      ]);
    }
    function k(e, t, n, r) {
      return s._(/*BTDS*/ "", [
        s._param("name of the group history receiver", e),
        s._param("name of the second group history receiver", t),
        s._param("timestamp", n),
        s._param("name of the non-history receiver", r),
      ]);
    }
    function I(e, t, n, o) {
      return s._(/*BTDS*/ "", [
        s._plural(t, "number", r("WAWebL10N").n(t)),
        s._param("name of the group history receiver", e),
        s._param("timestamp", n),
        s._param("name of the non-history receiver", o),
      ]);
    }
    function T(e) {
      return s._(/*BTDS*/ "", [
        s._param("name of the group history receiver", e),
      ]);
    }
    function D(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("name of the group history receiver", e),
        s._param("name of the second group history receiver", t),
      ]);
    }
    function x(e, t) {
      return s._(/*BTDS*/ "", [
        s._plural(t, "number", r("WAWebL10N").n(t)),
        s._param("name of the group history receiver", e),
      ]);
    }
    function $(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("name of the group history receiver", e),
        s._param("name of the non-history receiver", t),
      ]);
    }
    function P(e, t, n) {
      return s._(/*BTDS*/ "", [
        s._param("name of the group history receiver", e),
        s._param("name of the second group history receiver", t),
        s._param("name of the non-history receiver", n),
      ]);
    }
    function N(e, t, n) {
      return s._(/*BTDS*/ "", [
        s._plural(t, "number", r("WAWebL10N").n(t)),
        s._param("name of the group history receiver", e),
        s._param("name of the non-history receiver", n),
      ]);
    }
    function M(e) {
      return s._(/*BTDS*/ "", [s._param("author name", e)]);
    }
    function w(e) {
      return s._(/*BTDS*/ "", [s._param("author name", e)]);
    }
    function A() {
      return r("fbs")._(/*BTDS*/ "");
    }
    function F(e, t) {
      return e.length === 0 ? null : O(e[0], t);
    }
    function O(e, t) {
      if (
        W(e) &&
        o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled()
      )
        return B(e);
      var n = o("WAWebContactCollection").ContactCollection.get(e);
      return n != null
        ? t(n)
        : W(e) &&
            o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled()
          ? B(e)
          : e.toString();
    }
    function B(e) {
      var t = o("WAWebBotProfileCollection").BotProfileCollection.get(e);
      return o("WAWebGroupAgentAuthorName").getGroupAgentAuthorName({
        agentWid: e,
        product: t == null ? void 0 : t.product,
        profileName: t == null ? void 0 : t.name,
        pushname: null,
      });
    }
    function W(e) {
      return (
        o("WAWebBotUtils").isWidGroupAgentFbidWid(e) &&
        !o("WAWebBotStaticProfiles").isStaticProfile(e)
      );
    }
    ((l.formatMessageHistoryBundleBody = e),
      (l.formatMessageHistoryBundleBodyFor = u),
      (l.oneReceiverBodyWithoutDate = T),
      (l.twoReceiversBodyWithoutDate = D),
      (l.manyReceiversBodyWithoutDate = x),
      (l.oneReceiverWithNonReceiverBodyWithoutDate = $),
      (l.twoReceiversWithNonReceiverBodyWithoutDate = P),
      (l.manyReceiversWithNonReceiverBodyWithoutDate = N),
      (l.historyReceivedBodyWithoutDate = M),
      (l.partialHistoryReceivedBodyWithoutDate = w),
      (l.viewDetailsCTAText = A),
      (l.getHistoryReceiverName = O));
  },
  226,
);
