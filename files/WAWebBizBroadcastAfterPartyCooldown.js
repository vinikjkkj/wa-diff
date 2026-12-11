__d(
  "WAWebBizBroadcastAfterPartyCooldown",
  ["WAWebUserPrefsStore"],
  function (t, n, r, o, a, i, l) {
    var e = "bb_after_party_dismissals",
      s = 3;
    function u() {
      var e = _(),
        t = new Date();
      return d(e, t) ? !1 : m(e, t) < s;
    }
    function c() {
      var t = _(),
        n = new Date();
      d(t, n) ||
        r("WAWebUserPrefsStore").setUser(
          e,
          { lastDismissMs: n.getTime(), monthDismissCount: m(t, n) + 1 },
          { shouldWriteToIdb: !1 },
        );
    }
    function d(e, t) {
      if (e == null) return !1;
      var n = new Date(e.lastDismissMs);
      return p(n, t) && n.getDate() === t.getDate();
    }
    function m(e, t) {
      return e != null && p(new Date(e.lastDismissMs), t)
        ? e.monthDismissCount
        : 0;
    }
    function p(e, t) {
      return (
        e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth()
      );
    }
    function _() {
      var t = r("WAWebUserPrefsStore").getUser(e);
      if (t == null || typeof t != "object" || Array.isArray(t)) return null;
      var n = t.lastDismissMs,
        o = t.monthDismissCount;
      return typeof n != "number" ||
        !isFinite(n) ||
        typeof o != "number" ||
        !isFinite(o)
        ? null
        : { lastDismissMs: n, monthDismissCount: o };
    }
    ((l.shouldShowBizBroadcastAfterParty = u),
      (l.recordBizBroadcastAfterPartyDismiss = c));
  },
  98,
);
