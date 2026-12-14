__d(
  "WAWebOutContactUserPrefs",
  ["$InternalEnum", "WATimeUtils", "WAWebUserPrefsStore"],
  function (t, n, r, o, a, i, l) {
    var e = 7,
      s = e * o("WATimeUtils").DAY_SECONDS,
      u = 500,
      c = n("$InternalEnum").Mirrored([
        "InviteJourneySessionId",
        "DeactivatedStatusRefreshTimestamps",
      ]);
    function d() {
      var e = r("WAWebUserPrefsStore").getUser(c.InviteJourneySessionId);
      return typeof e == "number" ? e : null;
    }
    function m(e) {
      r("WAWebUserPrefsStore").setUser(c.InviteJourneySessionId, e, {
        shouldWriteToIdb: !1,
      });
    }
    function p() {
      r("WAWebUserPrefsStore").setUser(c.InviteJourneySessionId, null, {
        shouldWriteToIdb: !1,
      });
    }
    function _(e) {
      var t = y(),
        n = t[e.toString()];
      return typeof n == "number" ? n : null;
    }
    function f(e, t) {
      var n = C(y(), t);
      n[e.toString()] = t;
      var o = b(n);
      r("WAWebUserPrefsStore").setUser(
        c.DeactivatedStatusRefreshTimestamps,
        o,
        { shouldWriteToIdb: !0 },
      );
    }
    function g(e) {
      var t = e.toString(),
        n = y();
      if (t in n) {
        var o = babelHelpers.extends({}, n);
        (delete o[t],
          r("WAWebUserPrefsStore").setUser(
            c.DeactivatedStatusRefreshTimestamps,
            o,
            { shouldWriteToIdb: !0 },
          ));
      }
    }
    function h() {
      r("WAWebUserPrefsStore").setUser(
        c.DeactivatedStatusRefreshTimestamps,
        null,
        { shouldWriteToIdb: !0 },
      );
    }
    function y() {
      var e = r("WAWebUserPrefsStore").getUser(
        c.DeactivatedStatusRefreshTimestamps,
      );
      if (e == null || typeof e != "object" || Array.isArray(e)) return {};
      var t = {};
      for (var n of Object.entries(e)) {
        var o = n[0],
          a = n[1];
        typeof a == "number" && (t[o] = a);
      }
      return t;
    }
    function C(e, t) {
      var n = t - s,
        r = {};
      for (var o of Object.entries(e)) {
        var a = o[0],
          i = o[1];
        i > n && (r[a] = i);
      }
      return r;
    }
    function b(e) {
      var t = Object.entries(e);
      if (t.length <= u) return e;
      t.sort(function (e, t) {
        var n = e[1],
          r = t[1];
        return r - n;
      });
      var n = {};
      for (var r of t.slice(0, u)) {
        var o = r[0],
          a = r[1];
        n[o] = a;
      }
      return n;
    }
    function v(e, t) {
      return e == null || (t != null && t > e)
        ? !1
        : o("WATimeUtils").unixTime() - e < s;
    }
    ((l.DEACTIVATED_STATUS_REFRESH_COOLDOWN_DAYS = e),
      (l.DEACTIVATED_STATUS_REFRESH_COOLDOWN_SECONDS = s),
      (l.getInviteJourneySessionId = d),
      (l.setInviteJourneySessionId = m),
      (l.clearInviteJourneySessionId = p),
      (l.getDeactivatedStatusRefreshTimestamp = _),
      (l.recordDeactivatedStatusRefreshTimestamp = f),
      (l.clearDeactivatedStatusRefreshTimestamp = g),
      (l.clearDeactivatedStatusRefreshTimestamps = h),
      (l.isDeactivatedStatusRefreshInCooldown = v));
  },
  98,
);
