__d(
  "WAWebChatlistBannerCooldown",
  [
    "WATimeUtils",
    "WAWebChatlistBannerCoordinatorGating",
    "WAWebUserPrefsKeys",
    "WAWebUserPrefsStore",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = [
        (e = o("WATimeUtils")).DAY_SECONDS,
        3 * e.DAY_SECONDS,
        7 * e.DAY_SECONDS,
      ],
      u = 30 * e.DAY_SECONDS,
      c = new Set(),
      d = null;
    function m() {
      var e = o("WATimeUtils").unixTime(),
        t = C(),
        n = t == null || e - t.lastDismissTime > u ? 1 : t.dismissCount + 1;
      (r("WAWebUserPrefsStore").setUser(
        o("WAWebUserPrefsKeys").UserPrefs.ChatlistBannerCooldown,
        { dismissCount: n, lastDismissTime: e },
      ),
        h());
    }
    function p() {
      o(
        "WAWebChatlistBannerCoordinatorGating",
      ).isChatlistBannerCoordinatorEnabled() && m();
    }
    function _() {
      var e = C();
      if (e == null) return null;
      var t = Math.min(e.dismissCount, s.length) - 1;
      return o("WATimeUtils").castToUnixTime(e.lastDismissTime + s[t]);
    }
    function f() {
      var e = _();
      return e != null && o("WATimeUtils").unixTime() < e;
    }
    function g(e) {
      return (
        c.add(e),
        y(),
        function () {
          (c.delete(e), y());
        }
      );
    }
    function h() {
      (c.forEach(function (e) {
        return e();
      }),
        y());
    }
    function y() {
      d != null && (window.clearTimeout(d), (d = null));
      var e = _();
      c.size === 0 ||
        e == null ||
        o("WATimeUtils").unixTime() >= e ||
        (d = window.setTimeout(function () {
          ((d = null), h());
        }, o("WATimeUtils").cappedMillisecondsUntil(e)));
    }
    function C() {
      var e = r("WAWebUserPrefsStore").getUser(
        o("WAWebUserPrefsKeys").UserPrefs.ChatlistBannerCooldown,
      );
      if (e == null || typeof e != "object" || Array.isArray(e)) return null;
      var t = e.dismissCount,
        n = e.lastDismissTime;
      if (typeof t != "number" || t < 1 || typeof n != "number") return null;
      var a = o("WATimeUtils").unixTime();
      return n > a
        ? (r("WAWebUserPrefsStore").setUser(
            o("WAWebUserPrefsKeys").UserPrefs.ChatlistBannerCooldown,
            { dismissCount: t, lastDismissTime: a },
          ),
          { dismissCount: t, lastDismissTime: a })
        : {
            dismissCount: t,
            lastDismissTime: o("WATimeUtils").castToUnixTime(n),
          };
    }
    ((l.recordChatlistBannerDismissal = m),
      (l.recordChatlistBannerDismissalIfCoordinated = p),
      (l.getChatlistBannerCooldownEndTime = _),
      (l.isChatlistBannerCooldownActive = f),
      (l.subscribeToChatlistBannerCooldown = g));
  },
  98,
);
