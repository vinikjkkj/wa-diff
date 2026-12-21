__d(
  "WAWebFormatMessageHistoryNoticeBody",
  [
    "fbt",
    "WALongInt",
    "WAWeb-moment",
    "WAWebChatContactUtils",
    "WAWebContactCollection",
    "WAWebContactGetters",
    "WAWebFormatMessageHistoryBundleBody",
    "WAWebFrontendContactGetters",
    "WAWebGroupHistoryGating",
    "WAWebL10N",
    "WAWebUserUtils",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      if (o("WAWebFrontendContactGetters").getIsMyContact(e))
        return o("WAWebFrontendContactGetters").getFormattedName(e);
      var t = o("WAWebFrontendContactGetters").getShownMemberName(e);
      if (t != null) return t;
      var n = o("WAWebContactGetters").getNotifyName(e);
      return n != null
        ? o("WAWebChatContactUtils").getFormattedNotifyName(n).toString()
        : o("WAWebFrontendContactGetters").getFormattedUsernameOrPhone(e);
    }
    function u(e) {
      return c({ author: e.author, metadata: e.groupHistoryBundleMetadata });
    }
    function c(t) {
      var n,
        a,
        i = t.author,
        l = t.metadata,
        s = o("WAWebGroupHistoryGating").isGroupHistoryViewDetailsEnabled();
      if (o("WAWebUserUtils").isMeAccount(i))
        return o(
          "WAWebFormatMessageHistoryBundleBody",
        ).formatMessageHistoryBundleBodyFor({ author: i, metadata: l }, null);
      var u = l == null ? void 0 : l.oldestMessageTimestampInWindow;
      if (l == null || u == null || i == null) return m();
      var c = (n = l.historyReceivers) != null ? n : [],
        h = c.map(function (t) {
          return o(
            "WAWebFormatMessageHistoryBundleBody",
          ).getHistoryReceiverName(t, e);
        }),
        y = o("WAWebContactCollection").ContactCollection.get(i),
        C = y ? e(y) : i.toString(),
        b = h[0] || "",
        S = (a = l.nonHistoryReceivers) != null ? a : [],
        R = v(S);
      if (s)
        return d({
          authorName: C,
          firstReceiverName: b,
          historyReceiverCount: c.length,
          nonHistoryReceiverName: R,
        });
      var L = Intl.DateTimeFormat(r("WAWeb-moment").locale(), {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }).format(Number(o("WALongInt").longIntToDecimalString(u)) * 1e3);
      return c.length === 1
        ? R != null
          ? f(C, b, L, R)
          : p(C, b, L)
        : R != null
          ? g(C, b, c.length - 1, L, R)
          : _({
              authorName: C,
              firstReceiverName: b,
              otherReceiverCount: c.length - 1,
              timestampString: L,
            });
    }
    function d(e) {
      var t = e.authorName,
        n = e.firstReceiverName,
        r = e.historyReceiverCount,
        o = e.nonHistoryReceiverName;
      if (r === 1) return o != null ? C(t, n, o) : h(t, n);
      var a = r - 1;
      return o != null
        ? b({
            authorName: t,
            firstReceiverName: n,
            nonHistoryReceiverName: o,
            otherReceiverCount: a,
          })
        : y({ authorName: t, firstReceiverName: n, otherReceiverCount: a });
    }
    function m() {
      return s._(/*BTDS*/ "");
    }
    function p(e, t, n) {
      return s._(/*BTDS*/ "", [
        s._param("author name", e),
        s._param("receiver name", t),
        s._param("timestamp", n),
      ]);
    }
    function _(e) {
      var t = e.authorName,
        n = e.firstReceiverName,
        o = e.otherReceiverCount,
        a = e.timestampString;
      return s._(/*BTDS*/ "", [
        s._plural(o, "number", r("WAWebL10N").n(o)),
        s._param("author name", t),
        s._param("receiver name", n),
        s._param("timestamp", a),
      ]);
    }
    function f(e, t, n, r) {
      return s._(/*BTDS*/ "", [
        s._param("author name", e),
        s._param("receiver name", t),
        s._param("timestamp", n),
        s._param("name of the non-history receiver", r),
      ]);
    }
    function g(e, t, n, o, a) {
      return s._(/*BTDS*/ "", [
        s._plural(n, "number", r("WAWebL10N").n(n)),
        s._param("author name", e),
        s._param("receiver name", t),
        s._param("timestamp", o),
        s._param("name of the non-history receiver", a),
      ]);
    }
    function h(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("author name", e),
        s._param("receiver name", t),
      ]);
    }
    function y(e) {
      var t = e.authorName,
        n = e.firstReceiverName,
        o = e.otherReceiverCount;
      return s._(/*BTDS*/ "", [
        s._plural(o, "number", r("WAWebL10N").n(o)),
        s._param("author name", t),
        s._param("receiver name", n),
      ]);
    }
    function C(e, t, n) {
      return s._(/*BTDS*/ "", [
        s._param("author name", e),
        s._param("receiver name", t),
        s._param("name of the non-history receiver", n),
      ]);
    }
    function b(e) {
      var t = e.authorName,
        n = e.firstReceiverName,
        o = e.nonHistoryReceiverName,
        a = e.otherReceiverCount;
      return s._(/*BTDS*/ "", [
        s._plural(a, "number", r("WAWebL10N").n(a)),
        s._param("author name", t),
        s._param("receiver name", n),
        s._param("name of the non-history receiver", o),
      ]);
    }
    function v(t) {
      return t.length === 0
        ? null
        : o("WAWebFormatMessageHistoryBundleBody").getHistoryReceiverName(
            t[0],
            e,
          );
    }
    ((l.formatMessageHistoryNoticeBody = u),
      (l.formatMessageHistoryNoticeBodyFor = c),
      (l.oneReceiverNoticeWithoutDate = h),
      (l.manyReceiversNoticeWithoutDate = y),
      (l.oneReceiverWithNonReceiverNoticeWithoutDate = C),
      (l.manyReceiversWithNonReceiverNoticeWithoutDate = b));
  },
  226,
);
