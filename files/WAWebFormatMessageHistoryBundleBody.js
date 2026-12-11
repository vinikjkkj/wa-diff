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
    "WAWebGroupHistoryMsgData.flow",
    "WAWebL10N",
    "WAWebUserUtils",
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
        L =
          l != null
            ? o("WAWebContactCollection").ContactCollection.get(l)
            : null,
        E = L ? u(L) : (n = l == null ? void 0 : l.toString()) != null ? n : "";
      if (
        t ===
          o("WAWebGroupHistoryMsgData.flow").MessageHistoryBundleProcessState
            .FAILED ||
        t ===
          o("WAWebGroupHistoryMsgData.flow").MessageHistoryBundleProcessState
            .FAILED_NO_RETRY
      )
        return d(E);
      if (
        t ===
        o("WAWebGroupHistoryMsgData.flow").MessageHistoryBundleProcessState
          .DEDUPED
      )
        return m(E);
      if (
        t ===
          o("WAWebGroupHistoryMsgData.flow").MessageHistoryBundleProcessState
            .DOWNLOADING ||
        t ===
          o("WAWebGroupHistoryMsgData.flow").MessageHistoryBundleProcessState
            .PROCESSING
      )
        return p(E);
      var k = s == null ? void 0 : s.oldestMessageTimestampInWindow;
      if (s == null || k == null) return c();
      var I = Intl.DateTimeFormat(r("WAWeb-moment").locale(), {
          month: "short",
          day: "numeric",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit",
        }).format(Number(o("WALongInt").longIntToDecimalString(k)) * 1e3),
        T = (a = s.historyReceivers) != null ? a : [],
        D = T.map(function (e) {
          return R(e, u);
        }),
        x = D[0] || "",
        $ = (i = s.nonHistoryReceivers) != null ? i : [],
        P = S($, u);
      if (l != null && o("WAWebUserUtils").isMeAccount(l)) {
        if (T.length === 1) return P != null ? C(x, I, P) : _(x, I);
        if (T.length === 2) {
          var N = D[1] || "";
          return P != null ? b(x, N, I, P) : f(x, N, I);
        }
        return P != null
          ? v(x, T.length - 1, I, P)
          : g({
              firstReceiverName: x,
              otherReceiverCount: T.length - 1,
              timestampString: I,
            });
      }
      return t ===
        o("WAWebGroupHistoryMsgData.flow").MessageHistoryBundleProcessState
          .INJECTED_PARTIAL
        ? h(E, I)
        : y(E, I);
    }
    function c() {
      return s._(/*BTDS*/ "");
    }
    function d(e) {
      return s._(/*BTDS*/ "", [s._param("sender contact name", e)]);
    }
    function m(e) {
      return s._(/*BTDS*/ "", [s._param("sender contact name", e)]);
    }
    function p(e) {
      return s._(/*BTDS*/ "", [s._param("sender contact name", e)]);
    }
    function _(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("name of the group history receiver", e),
        s._param("timestamp", t),
      ]);
    }
    function f(e, t, n) {
      return s._(/*BTDS*/ "", [
        s._param("name of the group history receiver", e),
        s._param("name of the second group history receiver", t),
        s._param("timestamp", n),
      ]);
    }
    function g(e) {
      var t = e.firstReceiverName,
        n = e.otherReceiverCount,
        o = e.timestampString;
      return s._(/*BTDS*/ "", [
        s._plural(n, "number", r("WAWebL10N").n(n)),
        s._param("name of the group history receiver", t),
        s._param("timestamp", o),
      ]);
    }
    function h(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("author name", e),
        s._param("timestamp", t),
      ]);
    }
    function y(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("author name", e),
        s._param("timestamp", t),
      ]);
    }
    function C(e, t, n) {
      return s._(/*BTDS*/ "", [
        s._param("name of the group history receiver", e),
        s._param("timestamp", t),
        s._param("name of the non-history receiver", n),
      ]);
    }
    function b(e, t, n, r) {
      return s._(/*BTDS*/ "", [
        s._param("name of the group history receiver", e),
        s._param("name of the second group history receiver", t),
        s._param("timestamp", n),
        s._param("name of the non-history receiver", r),
      ]);
    }
    function v(e, t, n, o) {
      return s._(/*BTDS*/ "", [
        s._plural(t, "number", r("WAWebL10N").n(t)),
        s._param("name of the group history receiver", e),
        s._param("timestamp", n),
        s._param("name of the non-history receiver", o),
      ]);
    }
    function S(e, t) {
      return e.length === 0 ? null : R(e[0], t);
    }
    function R(e, t) {
      if (
        E(e) &&
        o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled()
      )
        return L(e);
      var n = o("WAWebContactCollection").ContactCollection.get(e);
      return n != null
        ? t(n)
        : E(e) &&
            o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled()
          ? L(e)
          : e.toString();
    }
    function L(e) {
      var t = o("WAWebBotProfileCollection").BotProfileCollection.get(e);
      return o("WAWebGroupAgentAuthorName").getGroupAgentAuthorName({
        agentWid: e,
        product: t == null ? void 0 : t.product,
        profileName: t == null ? void 0 : t.name,
        pushname: null,
      });
    }
    function E(e) {
      return (
        o("WAWebBotUtils").isWidGroupAgentFbidWid(e) &&
        !o("WAWebBotStaticProfiles").isStaticProfile(e)
      );
    }
    ((l.formatMessageHistoryBundleBody = e),
      (l.formatMessageHistoryBundleBodyFor = u),
      (l.getHistoryReceiverName = R));
  },
  226,
);
